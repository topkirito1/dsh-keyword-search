/**
 * Host half of the keyword search bundle.
 *
 * The shipped session search endpoint filters by whole FTS tokens, so a CJK
 * phrase without word separators ("安装dsh-market") cannot match the longer
 * token it lives in ("帮我安装插件dsh-market"). This half exposes a same-origin
 * JSON endpoint that scans the current surface with the session-query string
 * filter instead: literal, case-insensitive substring matching across every
 * persisted session in the workspace.
 */

const SEARCH_PATH = '/plugins/keyword-search/search'
const DEFAULT_LIMIT = 30
const MAX_QUERY_LENGTH = 200
const TIME_BUDGET_MS = 4000

export const inject = ['webServer', 'connection', 'sessionQuery']

/** Build a bounded plain-text excerpt around the first literal occurrence. */
function excerpt(text, query) {
  const source = typeof text === 'string' ? text : ''
  const needle = query.toLowerCase()
  const at = source.toLowerCase().indexOf(needle)
  if (at < 0) {
    const head = source.replace(/\s+/g, ' ').slice(0, 180)
    return head.length > 0 ? head + (head.length < source.length ? '…' : '') : ''
  }
  const start = Math.max(0, at - 60)
  const end = Math.min(source.length, at + query.length + 120)
  const body = source.slice(start, end).replace(/\s+/g, ' ')
  return (start > 0 ? '…' : '') + body + (end < source.length ? '…' : '')
}

export function apply(ctx) {
  /**
   * Scan sessions newest-first and collect the first literal-text hit per
   * session. Stops on the result limit or the time budget, reporting whether
   * anything remains unexamined as `hasMore`.
   */
  const search = async (query, limit, signal) => {
    const text = query.trim().slice(0, MAX_QUERY_LENGTH)
    if (text.length === 0) return { items: [], hasMore: false }
    const deadline = Date.now() + TIME_BUDGET_MS
    const sessions = await ctx.sessionQuery.listSessions(signal)
    const items = []
    for (const record of sessions) {
      if (record.header.cwd === undefined) continue
      if (items.length >= limit) return { items, hasMore: true }
      if (Date.now() > deadline) return { items, hasMore: true }
      let hits
      try {
        hits = await ctx.sessionQuery.filterEvents(record.header.id, [
          { kind: 'surface', values: ['current'] },
          { kind: 'text', text },
        ])
      } catch {
        // A session the scan cannot decode must not fail the whole search.
        continue
      }
      if (hits.length === 0) continue
      // Prefer the turn's final answer over tool/process rows: pick the last
      // matching assistant message, else the first user message, else tool.
      const preference = doc => doc.type === 'assistant/message'
        ? 0
        : doc.type === 'user/message' ? 1 : doc.type === 'tool/result' ? 2 : 3
      const ranked = hits.slice().sort((left, right) => {
        const delta = preference(left) - preference(right)
        if (delta !== 0) return delta
        return preference(left) === 0 ? right.seq - left.seq : left.seq - right.seq
      })
      // Only report message hits whose reply text (not reasoning) contains the
      // query; a reasoning-only match must not surface as a session result.
      let chosen = null
      for (const candidate of ranked) {
        // Workspace results are the assistant's replies only; context injections,
        // tool output and reasoning never surface as a session hit.
        if (candidate.type !== 'assistant/message') continue
        let source = candidate.text
        if (candidate.type.endsWith('/message')) {
          try {
            const window = await ctx.sessionQuery.readEvent({ sessionId: record.header.id, seq: candidate.seq })
            const content = window && window.target && window.target.data && window.target.data.message
              ? window.target.data.message.content
              : undefined
            if (Array.isArray(content)) {
              const parts = []
              for (const block of content) {
                if (block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
              }
              source = parts.join('\n')
            }
          } catch {
            source = candidate.text
          }
        }
        if (source.toLowerCase().indexOf(text.toLowerCase()) === -1) continue
        chosen = { hit: candidate, source }
        break
      }
      if (chosen === null) continue
      const hit = chosen.hit
      const snippet = excerpt(chosen.source, text)
      if (snippet.length === 0) continue
      let title = ''
      try {
        const latest = await ctx.sessionQuery.readTitle(record.header.id)
        title = latest !== undefined && typeof latest.title === 'string' ? latest.title : ''
      } catch {
        title = ''
      }
      items.push({ sessionId: record.header.id, title, snippet, type: hit.type, time: hit.time })
    }
    return { items, hasMore: false }
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: SEARCH_PATH,
    handler: async (req, res) => {
      const rejection = ctx.connection.requestRejection(req)
      if (rejection !== undefined) {
        res.statusCode = rejection
        res.end()
        return
      }
      if (req.method !== 'GET') {
        res.statusCode = 405
        res.setHeader('allow', 'GET')
        res.end()
        return
      }
      const url = new URL(String(req.url), 'http://localhost')
      const query = url.searchParams.get('q') ?? ''
      const rawLimit = Number(url.searchParams.get('limit') ?? DEFAULT_LIMIT)
      const limit = Number.isFinite(rawLimit) ? Math.min(100, Math.max(1, Math.trunc(rawLimit))) : DEFAULT_LIMIT
      try {
        const result = await search(query, limit)
        res.statusCode = 200
        res.setHeader('content-type', 'application/json; charset=utf-8')
        res.setHeader('cache-control', 'no-store')
        res.end(JSON.stringify(result))
      } catch (error) {
        res.statusCode = 500
        res.setHeader('content-type', 'application/json; charset=utf-8')
        res.end(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }))
      }
    },
  }), 'keyword-search: workspace search endpoint')
}
