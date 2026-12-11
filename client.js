window.__ModuleLoader__.load({
  id: 'dsh-keyword-search',
  factory(require) {
    const React = require('react')
    const { createPortal } = require('react-dom')
    const h = React.createElement

    const NS = 'keyword-search'
    const SLOT = 'conversation.session.header.utilities'
    const ORDER = 30
    const RESULT_LIMIT = 150
    const COUNT_LIMIT = 5000
    const NODE_LIMIT = 30
    const TEXT_LIMIT = 200000
    const PANEL_WIDTH = 460
    const WORKSPACE_SEARCH_PATH = '/plugins/keyword-search/search'
    const NATIVE_HIGHLIGHT = 'dsh-conv-search-hit'
    const HIGHLIGHT_MS = 10000
    const MAX_HIGHLIGHT_RANGES = 60
    const MAX_HIGHLIGHT_RECTS = 240

    const EN = {
      'button.label': 'Search conversation',
      'button.close': 'Close search',
      'button.shortcut': 'Ctrl+F',
      'scope.label': 'Search scope',
      'scope.current': 'This chat',
      'scope.workspace': 'All sessions',
      'workspace.count': '{count} sessions',
      'workspace.countMore': '{count}+ sessions',
      'workspace.searching': 'Searching all sessions…',
      'workspace.empty': 'No matches in other sessions',
      'workspace.error': 'Workspace search failed',
      'workspace.note': 'One best match per session; click a row to open that session',
      'workspace.open': 'Open',
      'workspace.untitled': 'Untitled session',
      'workspace.filterHint': 'Type filters apply to this chat only',
      'filter.label': 'Type',
      'filter.all': 'All',
      'filter.user': 'You',
      'filter.assistant': 'Assistant',
      'filter.tool': 'Tool',
      'filter.context': 'Context',
      'filter.other': 'Other',
      'panel.placeholder': 'Search this conversation…',
      'panel.empty': 'No matches in this conversation',
      'panel.emptyFiltered': 'No matches for this type',
      'panel.idle': 'Type a keyword to search messages, replies, tool calls and outputs.',
      'panel.scope': 'Searches the loaded conversation only',
      'panel.hint': '↑↓ move · ←→ type · Enter jump · Esc close',
      'panel.count': '{count} matches',
      'panel.capped': 'Showing {shown} of {count} matches',
      'panel.truncated': '{count} very long entries searched only up to 200k characters',
      'panel.notVisible': 'This match is not visible right now — expand the folded section, then try again',
      'panel.notShown': 'Not shown',
      'panel.failed': 'Search panel failed to load. Click the search button to retry.',
      'role.user': 'You',
      'role.assistant': 'Assistant',
      'role.tool': 'Tool',
      'role.context': 'Context',
      'role.notice': 'Notice',
      'role.command': 'Command',
      'role.compaction': 'Summary',
      'role.error': 'Error',
      'role.retry': 'Retry',
      'role.workflow': 'Workflow',
      'role.system': 'System',
      'role.other': 'Other',
      'turn.label': 'Turn {turn}',
    }

    const ZH = {
      'button.label': '搜索对话',
      'button.close': '关闭搜索',
      'button.shortcut': 'Ctrl+F',
      'scope.label': '搜索范围',
      'scope.current': '当前对话',
      'scope.workspace': '全部会话',
      'workspace.count': '{count} 个会话',
      'workspace.countMore': '{count}+ 个会话',
      'workspace.searching': '正在搜索全部会话…',
      'workspace.empty': '其他会话中没有匹配',
      'workspace.error': '全量搜索失败',
      'workspace.note': '每个会话显示最匹配的一处；点击打开该会话',
      'workspace.open': '打开',
      'workspace.untitled': '未命名会话',
      'workspace.filterHint': '类型筛选仅用于当前对话',
      'filter.label': '类型',
      'filter.all': '全部',
      'filter.user': '你',
      'filter.assistant': '助手',
      'filter.tool': '工具',
      'filter.context': '上下文',
      'filter.other': '其他',
      'panel.placeholder': '搜索本对话…',
      'panel.empty': '本对话中没有匹配',
      'panel.emptyFiltered': '该类型下没有匹配',
      'panel.idle': '输入关键字，搜索消息、回答、工具调用与输出。',
      'panel.scope': '仅搜索已加载的对话内容',
      'panel.hint': '↑↓ 结果 · ←→ 筛选 · Enter 跳转 · Esc 关闭',
      'panel.count': '{count} 处匹配',
      'panel.capped': '共 {count} 处，显示前 {shown} 处',
      'panel.truncated': '{count} 条超长内容只搜索了前 20 万字符',
      'panel.notVisible': '该匹配当前不可见（可能已折叠或未加载），请展开后重试',
      'panel.notShown': '未显示',
      'panel.failed': '搜索面板加载失败，点击搜索按钮重试。',
      'role.user': '你',
      'role.assistant': '助手',
      'role.tool': '工具',
      'role.context': '上下文',
      'role.notice': '通知',
      'role.command': '命令',
      'role.compaction': '压缩摘要',
      'role.error': '错误',
      'role.retry': '重试',
      'role.workflow': '工作流',
      'role.system': '系统',
      'role.other': '其他',
      'turn.label': '第 {turn} 轮',
    }

    const CSS = `
.dsh-conv-search__trigger{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none}
.dsh-conv-search__trigger:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-conv-search__trigger:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
.dsh-conv-search__panel{position:fixed;z-index:1200;display:flex;flex-direction:column;max-height:min(60vh,520px);overflow:hidden;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l1);border-radius:12px;box-shadow:0 10px 28px color-mix(in srgb,var(--dsw-alias-label-primary) 12%,transparent);color:var(--dsw-alias-label-primary);font-size:13px;line-height:1.5}
.dsh-conv-search__head{display:flex;align-items:center;gap:8px;height:42px;padding:0 10px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}
.dsh-conv-search__head-icon{display:flex;color:var(--dsw-alias-label-secondary);flex:none}
.dsh-conv-search__input{flex:1;min-width:0;height:100%;border:0;outline:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:14px}
.dsh-conv-search__input::placeholder{color:var(--dsw-alias-label-secondary);opacity:.75}
.dsh-conv-search__count{flex:none;color:var(--dsw-alias-label-secondary);font-size:12px;font-variant-numeric:tabular-nums}
.dsh-conv-search__close{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none}
.dsh-conv-search__close:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.dsh-conv-search__filters{display:flex;align-items:center;gap:4px;flex:none;padding:6px 10px;overflow-x:auto;border-bottom:1px solid var(--dsw-alias-border-l1)}
.dsh-conv-search__filter{flex:none;height:24px;padding:0 9px;border:1px solid transparent;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer}
.dsh-conv-search__filter:hover{background:var(--dsw-alias-bg-layer-2)}
.dsh-conv-search__filter.is-active{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);font-weight:600}
.dsh-conv-search__sep{flex:none;width:1px;height:16px;margin:0 4px;background:var(--dsw-alias-border-l1)}
.dsh-conv-search__title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:12px}
.dsh-conv-search__scopenote{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}
.dsh-conv-search__list{flex:1;overflow-y:auto;padding:6px}
.dsh-conv-search__row{display:flex;flex-direction:column;gap:3px;padding:7px 9px;border:1px solid transparent;border-radius:8px;cursor:pointer}
.dsh-conv-search__row.is-active{background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l1)}
.dsh-conv-search__meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}
.dsh-conv-search__role{flex:none;padding:0 5px;border-radius:5px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:600;line-height:18px}
.dsh-conv-search__chip{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px}
.dsh-conv-search__chip--muted{color:var(--dsw-alias-state-idle-primary)}
.dsh-conv-search__time{flex:none;color:var(--dsw-alias-label-secondary);font-size:11px;font-variant-numeric:tabular-nums}
.dsh-conv-search__snippet{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;color:var(--dsw-alias-label-primary);font-size:13px;word-break:break-word;overflow-wrap:anywhere}
::highlight(dsh-conv-search-hit){background-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}
.dsh-conv-search__mark{padding:0 1px;border-radius:3px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);color:inherit}
.dsh-conv-search__empty{flex:1;padding:22px 16px;text-align:center;color:var(--dsw-alias-label-secondary)}
.dsh-conv-search__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:11px;flex:none}
.dsh-conv-search__foot-note{color:var(--dsw-alias-state-warn-primary)}
`

    const SKIP_KINDS = new Set(['system-prompt', 'turn-tail', 'turn-process', 'command-input'])
    let panelSeq = 0
    /** Cross-session result waiting for its target session to mount. */
    let pendingWorkspaceTarget = null

    function pushString(parts, value) {
      if (typeof value === 'string' && value.length > 0) parts.push(value)
    }

    function pushContentBlocks(parts, blocks) {
      if (!Array.isArray(blocks)) return
      for (const block of blocks) {
        if (block === null || typeof block !== 'object') continue
        if (block.type === 'text' || block.type === 'reasoning') pushString(parts, block.text)
        else if (block.type === 'tool-call') {
          pushString(parts, block.name)
          pushString(parts, block.arguments)
        } else if (block.type === 'file') {
          if (block.attachment && typeof block.attachment === 'object') pushString(parts, block.attachment.name)
        } else if (typeof block.text === 'string') pushString(parts, block.text)
      }
    }

    function pushAssistantBlocks(parts, blocks) {
      if (!Array.isArray(blocks)) return
      for (const block of blocks) {
        if (block === null || typeof block !== 'object') continue
        if (block.kind === 'text' || block.kind === 'reasoning') pushString(parts, block.text)
        else if (block.kind === 'tool-call') {
          pushString(parts, block.name)
          pushString(parts, block.argsRaw)
        } else if (block.kind === 'other') pushContentBlocks(parts, [block.block])
        else if (typeof block.text === 'string') pushString(parts, block.text)
      }
    }

    function pushToolRoot(parts, root, depth) {
      if (root === null || typeof root !== 'object' || depth > 8) return
      pushString(parts, root.name)
      pushString(parts, root.argsRaw)
      pushContentBlocks(parts, root.content)
      if (root.error && typeof root.error === 'object') {
        pushString(parts, root.error.reason)
        pushString(parts, root.error.message)
      }
      if (Array.isArray(root.subCalls)) for (const sub of root.subCalls) pushToolRoot(parts, sub, depth + 1)
    }

    function safeJson(value) {
      try {
        const text = JSON.stringify(value)
        if (typeof text !== 'string') return { text: '', truncated: false }
        const truncated = text.length > 20000
        return { text: truncated ? text.slice(0, 20000) : text, truncated }
      } catch {
        return { text: '', truncated: false }
      }
    }

    /** Answer-only projection: reasoning and tool calls are not reply text. */
    function pushAnswerBlocks(parts, blocks) {
      if (!Array.isArray(blocks)) return
      for (const block of blocks) {
        if (block === null || typeof block !== 'object') continue
        if (block.kind === 'text') pushString(parts, block.text)
        else if (block.kind === 'other') pushContentBlocks(parts, [block.block])
        else if (typeof block.text === 'string' && block.kind !== 'reasoning' && block.kind !== 'tool-call') pushString(parts, block.text)
      }
    }

    const textCache = new WeakMap()

    function textEntry(node) {
      if (node === null || typeof node !== 'object') return { text: '', lower: '', truncated: false }
      const cached = textCache.get(node)
      if (cached !== undefined) return cached
      const data = node.data
      const parts = []
      let jsonTruncated = false
      if (data && typeof data === 'object') {
        switch (node.kind) {
          case 'user':
          case 'steering':
          case 'context':
          case 'turn-trigger':
          case 'question-reply':
            pushContentBlocks(parts, data.content)
            pushString(parts, data.text)
            break
          case 'assistant-step': {
            const finalNode = data.finalNode
            const blocks = finalNode && Array.isArray(finalNode.blocks) ? finalNode.blocks : data.blocks
            pushAnswerBlocks(parts, blocks)
            break
          }
          case 'tool-call':
            pushToolRoot(parts, data.root, 0)
            break
          case 'command':
            pushString(parts, data.name)
            pushString(parts, data.args)
            if (data.outcome && typeof data.outcome === 'object') pushString(parts, data.outcome.text)
            break
          case 'manual-compaction':
            if (data.command && typeof data.command === 'object') {
              pushString(parts, data.command.name)
              pushString(parts, data.command.args)
            }
            if (data.compaction && typeof data.compaction === 'object') pushString(parts, data.compaction.summary)
            break
          case 'compaction':
            pushString(parts, data.summary)
            break
          case 'turn-error':
            pushString(parts, data.message)
            break
          default:
            if (data.data !== undefined) {
              const json = safeJson(data.data)
              pushString(parts, json.text)
              jsonTruncated = json.truncated
            } else if (Array.isArray(data.blocks)) pushAssistantBlocks(parts, data.blocks)
            else if (Array.isArray(data.content)) pushContentBlocks(parts, data.content)
            else if (typeof data.text === 'string') pushString(parts, data.text)
            else if (typeof data.message === 'string') pushString(parts, data.message)
        }
      }
      const whole = parts.join('\n')
      const truncated = jsonTruncated || whole.length > TEXT_LIMIT
      const text = truncated ? whole.slice(0, TEXT_LIMIT) : whole
      const entry = { text, lower: text.toLowerCase(), truncated }
      textCache.set(node, entry)
      return entry
    }

    function turnOf(node) {
      const location = node.location
      if (location && (location.kind === 'turn' || location.kind === 'step')) return location.turn.turn
      return undefined
    }

    function timeOf(node) {
      const data = node.data
      if (data && typeof data === 'object') {
        if (typeof data.time === 'number') return data.time
        if (data.root && typeof data.root.time === 'number') return data.root.time
      }
      const location = node.location
      if (location && (location.kind === 'turn' || location.kind === 'step')) {
        const start = location.turn.start
        if (start && typeof start.time === 'number') return start.time
      }
      return undefined
    }

    function makeResult(node, text, index, length, shown, occurrence) {
      const start = Math.max(0, index - 64)
      const end = Math.min(text.length, index + length + 96)
      return {
        key: node.key,
        kind: node.kind,
        index,
        occurrence,
        turn: turnOf(node),
        time: timeOf(node),
        shown,
        before: (start > 0 ? '…' : '') + text.slice(start, index),
        match: text.slice(index, index + length),
        after: text.slice(index + length, end) + (end < text.length ? '…' : ''),
      }
    }

    const FILTERS = ['all', 'user', 'assistant', 'tool', 'context', 'other']

    function categoryOf(kind) {
      switch (kind) {
        case 'user':
        case 'steering':
          return 'user'
        case 'assistant-step':
          return 'assistant'
        case 'tool-call':
          return 'tool'
        case 'context':
        case 'turn-trigger':
        case 'question-reply':
          return 'context'
        default:
          return 'other'
      }
    }

    function collectMatches(store, order, query, filter) {
      const needle = query.trim()
      if (!needle) return { matches: [], total: 0, truncated: 0 }
      if (!store || typeof store.values !== 'function') return { matches: [], total: 0, truncated: 0 }
      const lower = needle.toLowerCase()
      const shownKeys = new Set(Array.isArray(order) ? order : [])
      const nodes = Array.from(store.values()).sort((left, right) => {
        const delta = (left.anchorSeq || 0) - (right.anchorSeq || 0)
        if (delta !== 0) return delta
        return left.key < right.key ? -1 : left.key > right.key ? 1 : 0
      })
      const matches = []
      let total = 0
      let truncated = 0
      for (const node of nodes) {
        if (SKIP_KINDS.has(node.kind)) continue
        if (filter !== 'all' && categoryOf(node.kind) !== filter) continue
        const entry = textEntry(node)
        if (entry.text.length === 0) continue
        if (entry.truncated) truncated += 1
        let index = entry.lower.indexOf(lower)
        let perNode = 0
        while (index !== -1 && total < COUNT_LIMIT) {
          total += 1
          if (matches.length < RESULT_LIMIT && perNode < NODE_LIMIT) {
            matches.push(makeResult(node, entry.text, index, needle.length, shownKeys.has(node.key), perNode))
            perNode += 1
          }
          index = entry.lower.indexOf(lower, index + lower.length)
        }
        if (total >= COUNT_LIMIT) break
      }
      return { matches, total, truncated }
    }

    function roleLabel(t, kind) {
      switch (kind) {
        case 'user':
        case 'steering':
          return t('role.user')
        case 'assistant-step':
          return t('role.assistant')
        case 'tool-call':
          return t('role.tool')
        case 'context':
          return t('role.context')
        case 'turn-trigger':
        case 'question-reply':
          return t('role.notice')
        case 'command':
        case 'command-input':
        case 'manual-compaction':
          return t('role.command')
        case 'compaction':
          return t('role.compaction')
        case 'turn-error':
          return t('role.error')
        case 'model-retry':
          return t('role.retry')
        case 'workflow-run':
          return t('role.workflow')
        case 'system-prompt':
          return t('role.system')
        default:
          return t('role.other')
      }
    }

    function formatTime(value) {
      try {
        return new Date(value).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      } catch {
        return ''
      }
    }

    function attributeEscape(value) {
      return String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
    }

    function searchScrollRoot(sessionId) {
      const wanted = String(sessionId)
      for (const element of document.querySelectorAll('[data-conversation-content]')) {
        if (element.getAttribute('data-conversation-session') !== wanted) continue
        const scroller = element.querySelector('[data-conversation-scroll]')
        if (scroller !== null) return scroller
      }
      return document.querySelector('[data-conversation-scroll]')
    }

    function isElementVisible(element) {
      if (element === null || element === undefined) return false
      if (element.closest('[hidden]') !== null || element.closest('[inert]') !== null) return false
      if (element.getClientRects().length === 0) return false
      const style = window.getComputedStyle(element)
      return style.display !== 'none' && style.visibility !== 'hidden'
    }

    /** Every rendered row carrying one stable Conversation key. */
    function rowsForNode(root, key) {
      if (root === null) return []
      try {
        return Array.from(root.querySelectorAll(`[data-chat-node-key="${attributeEscape(key)}"]`))
      } catch {
        return []
      }
    }

    /**
     * One Conversation node can render as several rows: a settled Assistant step
     * keeps its reasoning in a `reasoning` row and its reply in a `response` row,
     * both under the same key. Land on a row that really carries the query and
     * prefer the reply, so a hit in the answer never opens the thinking block.
     */
    function pickRowFor(rows, needle) {
      const visible = rows.filter(isElementVisible)
      const isReply = row => row.getAttribute('data-chat-group-part') !== 'reasoning'
        && row.getAttribute('data-chat-flow-kind') === 'assistant-step'
      const painted = visible.filter(row => literalRanges(row, needle).length > 0)
      const paintedReply = painted.filter(isReply)
      if (paintedReply.length > 0) return paintedReply[0]
      const paintedOther = painted.filter(row => row.getAttribute('data-chat-group-part') !== 'reasoning')
      if (paintedOther.length > 0) return paintedOther[0]
      if (painted.length > 0) return painted[0]
      const replies = visible.filter(row => row.getAttribute('data-chat-group-part') !== 'reasoning')
      if (replies.length > 0) return replies[0]
      if (visible.length > 0) return visible[0]
      return rows[0] ?? null
    }

    /** Literal, case-insensitive text ranges for one needle inside one row. */
    function literalRanges(element, needle) {
      const text = typeof needle === 'string' ? needle.trim() : ''
      if (text.length === 0 || element === null) return []
      const lower = text.toLowerCase()
      const ranges = []
      try {
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
          acceptNode(node) {
            const parent = node.parentElement
            if (parent !== null && parent.closest('script, style, mark') !== null) return NodeFilter.FILTER_REJECT
            return NodeFilter.FILTER_ACCEPT
          },
        })
        let node = walker.nextNode()
        while (node !== null && ranges.length < MAX_HIGHLIGHT_RANGES) {
          const content = node.nodeValue || ''
          const contentLower = content.toLowerCase()
          let at = contentLower.indexOf(lower)
          while (at !== -1 && ranges.length < MAX_HIGHLIGHT_RANGES) {
            const range = document.createRange()
            range.setStart(node, at)
            range.setEnd(node, at + text.length)
            ranges.push(range)
            at = contentLower.indexOf(lower, at + text.length)
          }
          node = walker.nextNode()
        }
      } catch {
        return []
      }
      return ranges
    }

    /** Register the ranges with the CSS Custom Highlight API when the engine has it. */
    function registerNativeHighlight(ranges) {
      if (typeof CSS === 'undefined' || CSS === null || CSS.highlights === undefined) return
      const HighlightCtor = typeof Highlight === 'function' ? Highlight : undefined
      if (HighlightCtor === undefined) return
      try {
        CSS.highlights.set(NATIVE_HIGHLIGHT, new HighlightCtor(...ranges))
      } catch {
        // The painted overlay is the primary cue; this call is only an enhancement.
      }
    }

    function clearNativeHighlight() {
      if (typeof CSS === 'undefined' || CSS === null || CSS.highlights === undefined) return
      try { CSS.highlights.delete(NATIVE_HIGHLIGHT) } catch { /* ignore */ }
    }

    let activeHighlight = null

    function clearMatchHighlight() {
      const current = activeHighlight
      if (current === null) return
      activeHighlight = null
      try { current() } catch { /* ignore */ }
    }

    /** Pick the one occurrence the caller asked for, clamped to what the row has. */
    function matchRange(element, needle, occurrence) {
      const ranges = literalRanges(element, needle)
      if (ranges.length === 0) return null
      const wanted = typeof occurrence === 'number' && Number.isSafeInteger(occurrence) && occurrence >= 0
        ? Math.min(occurrence, ranges.length - 1)
        : 0
      return ranges[wanted]
    }

    /**
     * Mark exactly one occurrence with a tight word-sized bar plus a slim edge
     * tick, and keep it aligned while the row scrolls. Nothing else is framed:
     * a whole-message outline reads as "a big box" and stops pointing anywhere.
     * @param element - row that holds the match.
     * @param needle - literal query text.
     * @param occurrence - zero-based occurrence inside the row, when known.
     */
    function paintMatchHighlight(element, needle, occurrence) {
      clearMatchHighlight()
      if (element === null) return
      const target = matchRange(element, needle, occurrence)
      if (target === null) return
      registerNativeHighlight([target])
      const host = document.createElement('div')
      host.setAttribute('data-dsh-conv-search-overlay', '')
      host.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:1199'
      const draw = () => {
        host.replaceChildren()
        let painted = 0
        for (const rect of target.getClientRects()) {
          if (painted >= MAX_HIGHLIGHT_RECTS) return
          if (rect.width < 1 || rect.height < 1) continue
          const bar = document.createElement('div')
          bar.style.cssText = `position:fixed;left:${Math.round(rect.left)}px;top:${Math.round(rect.top)}px;width:${Math.round(rect.width)}px;height:${Math.round(rect.height)}px;border-radius:3px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-brand-primary) 75%,transparent)`
          host.append(bar)
          const tick = document.createElement('div')
          tick.style.cssText = `position:fixed;left:${Math.max(0, Math.round(rect.left) - 7)}px;top:${Math.round(rect.top)}px;width:3px;height:${Math.round(rect.height)}px;border-radius:2px;background:var(--dsw-alias-brand-primary)`
          host.append(tick)
          painted += 1
        }
      }
      const reposition = () => { draw() }
      let timer = 0
      let ticker = 0
      const release = () => {
        window.removeEventListener('scroll', reposition, true)
        window.removeEventListener('resize', reposition)
        if (timer !== 0) window.clearTimeout(timer)
        if (ticker !== 0) window.clearInterval(ticker)
        try { host.remove() } catch { /* ignore */ }
        clearNativeHighlight()
      }
      window.addEventListener('scroll', reposition, true)
      window.addEventListener('resize', reposition)
      try { document.body.append(host) } catch { return }
      draw()
      // Detached nodes (session switch, re-render) yield no rects, so the tick
      // also retires the paint instead of leaving it stranded over new content.
      ticker = window.setInterval(reposition, 400)
      timer = window.setTimeout(() => {
        if (activeHighlight === release) activeHighlight = null
        try { release() } catch { /* ignore */ }
      }, HIGHLIGHT_MS)
      activeHighlight = release
    }

    /** Current search-panel box, which must not cover the landed match. */
    function searchPanelRect() {
      const panel = document.querySelector('[data-dsh-conversation-search="panel"], [data-dsh-keyword-search="panel"]')
      return panel === null ? null : panel.getBoundingClientRect()
    }

    /**
     * Scroll the conversation so the matched line is visible and clear of the
     * panel. Centering the whole message is not enough: a long answer puts the
     * keyword outside the viewport even though its row is centered, and a match
     * on the right side of a wide line can land under the panel.
     * @param scroller - conversation scroll container.
     * @param range - literal range of the match.
     * @returns whether the scroller was moved.
     */
    function scrollRangeIntoView(scroller, range) {
      if (scroller === null || range === null) return false
      let rect = null
      for (const candidate of range.getClientRects()) {
        if (candidate.width >= 1 && candidate.height >= 1) { rect = candidate; break }
      }
      if (rect === null) return false
      const box = scroller.getBoundingClientRect()
      let targetTop = box.top + box.height / 2 - rect.height / 2
      const panel = searchPanelRect()
      const overlapsPanel = panel !== null && rect.left < panel.right && rect.right > panel.left
        && targetTop < panel.bottom && targetTop + rect.height > panel.top
      if (overlapsPanel) {
        const below = panel.bottom + 24
        const above = panel.top - 24 - rect.height
        if (below + rect.height <= box.bottom - 16) targetTop = below
        else if (above >= box.top + 16) targetTop = above
      }
      // rect.top is viewport-relative, so scrolling by (rect.top - targetTop)
      // moves the matched line exactly onto targetTop. The jump is instant on
      // purpose: this scroll container ignores `behavior: 'smooth'`, and a search
      // jump should land immediately anyway.
      const top = scroller.scrollTop + (rect.top - targetTop)
      scroller.scrollTo({ top: Math.max(0, top), behavior: 'auto' })
      return true
    }

    function scrollToRow(element) {
      element.scrollIntoView({ block: 'center', behavior: 'auto' })
    }


    /**
     * Best-effort in-session landing for a cross-session hit: scroll the last
     * visible reply row whose rendered text contains the query, then highlight
     * the literal occurrences inside it. The target session may still be
     * mounting, so retry briefly before giving up.
     */
    function revealMatchInConversation(sessionId, needle, attempt = 0) {
      const text = typeof needle === 'string' ? needle.trim() : ''
      if (text.length === 0) return
      const root = searchScrollRoot(sessionId)
      if (root === null) {
        if (attempt < 20) window.setTimeout(() => revealMatchInConversation(sessionId, needle, attempt + 1), 250)
        return
      }
      const lower = text.toLowerCase()
      const rows = Array.from(root.querySelectorAll('[data-chat-node-key]'))
      const matched = rows.filter(row => isElementVisible(row) && (row.textContent || '').toLowerCase().includes(lower))
      if (matched.length === 0) {
        if (attempt < 20) window.setTimeout(() => revealMatchInConversation(sessionId, needle, attempt + 1), 250)
        return
      }
      // Only a row whose text nodes really contain the query can be highlighted;
      // wrappers such as the turn footer and its presented-file cards also quote
      // the reply text, so the answer row is ranked first.
      const painted = matched.filter(row => literalRanges(row, needle).length > 0)
      if (painted.length === 0) {
        if (attempt < 20) window.setTimeout(() => revealMatchInConversation(sessionId, needle, attempt + 1), 250)
        return
      }
      const answers = painted.filter(row => row.getAttribute('data-chat-flow-kind') === 'assistant-step'
        && row.getAttribute('data-chat-group-part') !== 'reasoning')
      const replies = painted.filter(row => row.getAttribute('data-chat-group-part') !== 'reasoning')
      const pool = answers.length > 0 ? answers : replies.length > 0 ? replies : painted
      const target = pool[pool.length - 1]
      if (!scrollRangeIntoView(root, matchRange(target, needle))) scrollToRow(target)
      paintMatchHighlight(target, needle)
    }

    function SearchIcon(props) {
      const size = props && props.size ? props.size : 16
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true,
      }, h('circle', { cx: 6.9, cy: 6.9, r: 4.6, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { d: 'M10.4 10.4 14 14', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function CloseIcon() {
      return h('svg', {
        width: 14, height: 14, viewBox: '0 0 14 14', fill: 'none', 'aria-hidden': true,
      }, h('path', { d: 'M3.5 3.5 10.5 10.5M10.5 3.5 3.5 10.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function SearchPanel(props) {
      const {
        useChat, sessionId, translate: t, anchorEl, onClose, query, onQueryChange,
        filter, onFilterChange, focusTick, scope, onScopeChange, uiWorkspace,
      } = props
      const order = useChat(snapshot => snapshot.order)
      // Finalized message content arrives through legacy.nodes; it is the re-search signal for settled text.
      const legacyNodes = useChat(snapshot => snapshot.legacy.nodes)
      const store = useChat(snapshot => snapshot.nodes)
      const [settledQuery, setSettledQuery] = React.useState(query)
      const [active, setActive] = React.useState(0)
      const [position, setPosition] = React.useState(null)
      const [notice, setNotice] = React.useState('')
      const [remote, setRemote] = React.useState({ status: 'idle', query: '', items: [], hasMore: false, error: '' })
      const pendingJumpRef = React.useRef(false)
      const inputRef = React.useRef(null)
      const panelRef = React.useRef(null)
      const listRef = React.useRef(null)
      const keyHandlerRef = React.useRef(null)
      const [uid] = React.useState(() => `dsh-conv-search-${panelSeq++}`)
      const listId = `${uid}-list`
      const itemId = index => `${uid}-option-${index}`

      React.useEffect(() => {
        const timer = setTimeout(() => setSettledQuery(query), 120)
        return () => clearTimeout(timer)
      }, [query])

      React.useEffect(() => {
        if (scope !== 'workspace') return undefined
        const text = settledQuery.trim()
        if (text.length === 0) {
          setRemote({ status: 'idle', query: '', items: [], hasMore: false, error: '' })
          return undefined
        }
        const controller = new AbortController()
        setRemote({ status: 'loading', query: text, items: [], hasMore: false, error: '' })
        fetch(`${WORKSPACE_SEARCH_PATH}?q=${encodeURIComponent(text)}&limit=30`, {
          signal: controller.signal,
          credentials: 'same-origin',
          headers: { accept: 'application/json' },
        }).then(response => {
          if (!response.ok) throw new Error(`HTTP ${response.status}`)
          return response.json()
        }).then(data => {
          if (controller.signal.aborted) return
          const items = Array.isArray(data && data.items)
            ? data.items
              .filter(row => row && typeof row.sessionId === 'string')
              .map(row => ({
                sessionId: row.sessionId,
                title: typeof row.title === 'string' ? row.title : '',
                snippet: typeof row.snippet === 'string' ? row.snippet : '',
              }))
            : []
          setRemote({
            status: 'ready',
            query: text,
            items,
            hasMore: data !== null && data !== undefined && data.hasMore === true,
            error: '',
          })
        }).catch(error => {
          if (controller.signal.aborted) return
          setRemote({
            status: 'error',
            query: text,
            items: [],
            hasMore: false,
            error: error && error.message ? String(error.message) : '',
          })
        })
        return () => controller.abort()
      }, [scope, settledQuery])

      const search = React.useMemo(
        () => collectMatches(store, order, settledQuery, filter),
        [store, order, legacyNodes, settledQuery, filter],
      )
      const results = search.matches
      const hasQuery = settledQuery.trim().length > 0
      const ready = position !== null
      const remoteQuery = settledQuery.trim()
      const remoteFresh = remote.query === remoteQuery
      const workspaceRows = React.useMemo(() => {
        if (scope !== 'workspace') return []
        return remote.items.map(item => ({
          sessionId: item.sessionId,
          title: item.title,
          snippet: item.snippet,
        }))
      }, [scope, remote.items])
      const rows = scope === 'workspace' ? workspaceRows : results
      const activeIndex = rows.length === 0 ? 0 : Math.min(active, rows.length - 1)
      const countText = !hasQuery
        ? ''
        : scope === 'workspace'
          ? remote.status === 'loading' || !remoteFresh
            ? t('workspace.searching')
            : remote.status === 'ready' && workspaceRows.length > 0
              ? remote.hasMore
                ? t('workspace.countMore', { count: workspaceRows.length })
                : t('workspace.count', { count: workspaceRows.length })
              : ''
          : search.total === 0
            ? ''
            : search.total > results.length
              ? t('panel.capped', { shown: results.length, count: search.total })
              : t('panel.count', { count: search.total })

      React.useEffect(() => {
        const timer = setTimeout(() => {
          const input = inputRef.current
          if (input !== null) input.focus()
        }, 30)
        return () => clearTimeout(timer)
      }, [focusTick, ready])

      React.useEffect(() => {
        clearMatchHighlight()
        setActive(0)
        setNotice('')
        if (pendingJumpRef.current) {
          pendingJumpRef.current = false
          if (scope === 'current') {
            const first = results[0]
            if (first !== undefined) jump(first, true)
          }
        }
      }, [settledQuery])

      React.useEffect(() => {
        setActive(0)
        setNotice('')
      }, [scope])

      React.useLayoutEffect(() => {
        const update = () => {
          if (!anchorEl) return
          const rect = anchorEl.getBoundingClientRect()
          const width = Math.min(PANEL_WIDTH, Math.max(240, window.innerWidth - 24))
          const right = Math.min(window.innerWidth - 12, Math.max(12, window.innerWidth - rect.right))
          const top = Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - 240))
          const maxHeight = Math.max(200, Math.min(520, Math.round(window.innerHeight * 0.6), window.innerHeight - top - 16))
          setPosition({ top, right, width, maxHeight })
        }
        update()
        window.addEventListener('resize', update)
        window.addEventListener('scroll', update, true)
        return () => {
          window.removeEventListener('resize', update)
          window.removeEventListener('scroll', update, true)
        }
      }, [anchorEl])

      React.useEffect(() => {
        const onPointerDown = event => {
          const panel = panelRef.current
          if (panel !== null && panel.contains(event.target)) return
          if (anchorEl && anchorEl.contains(event.target)) return
          onClose()
        }
        document.addEventListener('mousedown', onPointerDown, true)
        return () => document.removeEventListener('mousedown', onPointerDown, true)
      }, [anchorEl, onClose])

      React.useEffect(() => {
        const onKeyDown = event => {
          const panel = panelRef.current
          if (panel === null || panel.contains(event.target)) return
          const active = document.activeElement
          if (active !== null && active !== document.body && active !== panel) return
          if (keyHandlerRef.current !== null) keyHandlerRef.current(event)
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
      }, [])

      React.useEffect(() => {
        if (listRef.current === null) return
        const row = listRef.current.querySelector('[data-active="true"]')
        if (row !== null) row.scrollIntoView({ block: 'nearest' })
      }, [activeIndex, rows])

      // Chat keeps folded process content mounted with hidden="until-found" and
      // reveals it on the browser-find `beforematch` event; reuse that contract.
      const revealHiddenAt = element => {
        const hidden = element.closest('[hidden]')
        if (hidden === null) return false
        try {
          hidden.dispatchEvent(new Event('beforematch'))
          return true
        } catch {
          return false
        }
      }

      const jump = (result, advance = false) => {
        setNotice('')
        const root = searchScrollRoot(sessionId)
        const attempt = tries => {
          const rows = rowsForNode(root, result.key)
          if (rows.length === 0) {
            if (tries > 0) {
              setTimeout(() => attempt(tries - 1), 70)
              return
            }
            setNotice(t('panel.notVisible'))
            return
          }
          const target = pickRowFor(rows, settledQuery)
          if (target !== null && isElementVisible(target)) {
            const range = matchRange(target, settledQuery, result.occurrence)
            if (!scrollRangeIntoView(root, range)) scrollToRow(target)
            paintMatchHighlight(target, settledQuery, result.occurrence)
            if (advance && results.length > 1) setActive((activeIndex + 1) % results.length)
            return
          }
          // Unfold a folded row that carries the match before reporting a miss.
          const folded = rows.find(row => !isElementVisible(row) && revealHiddenAt(row))
          if (folded === undefined || tries <= 0) {
            setNotice(t('panel.notVisible'))
            return
          }
          setTimeout(() => attempt(tries - 1), 100)
        }
        attempt(4)
      }

      const switchFilter = step => {
        const current = Math.max(0, FILTERS.indexOf(filter))
        onFilterChange(FILTERS[(current + step + FILTERS.length) % FILTERS.length])
        setActive(0)
        setNotice('')
      }

      const openWorkspaceRow = row => {
        if (row === undefined) return
        const needle = settledQuery.trim()
        if (row.sessionId === sessionId) {
          onClose()
          setTimeout(() => revealMatchInConversation(sessionId, needle), 0)
          return
        }
        pendingWorkspaceTarget = { sessionId: row.sessionId, needle, anchor: row.snippet }
        if (uiWorkspace !== undefined && uiWorkspace !== null) uiWorkspace.openSession(row.sessionId)
        onClose()
      }

      const highlightSnippet = (text, needle) => {
        const source = typeof text === 'string' ? text : ''
        const query = needle.trim()
        if (query.length === 0) return source
        const at = source.toLowerCase().indexOf(query.toLowerCase())
        if (at < 0) return source
        return [
          source.slice(0, at),
          h('mark', { key: 'm', className: 'dsh-conv-search__mark' }, source.slice(at, at + query.length)),
          source.slice(at + query.length),
        ]
      }

      const onPanelKeyDown = event => {
        if (event.isComposing || event.keyCode === 229) return
        if (event.key === 'Escape') {
          event.preventDefault()
          onClose()
          return
        }
        // Enter before the debounce settles must not be swallowed: settle, then jump.
        if (query !== settledQuery) {
          if (event.key === 'Enter') {
            event.preventDefault()
            if (scope === 'current') pendingJumpRef.current = true
            setSettledQuery(query)
          } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            setSettledQuery(query)
          } else if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && scope === 'current') {
            if (event.shiftKey) return
            event.preventDefault()
            setSettledQuery(query)
            switchFilter(event.key === 'ArrowRight' ? 1 : -1)
          }
          // Printable keys keep native insertion; the debounce settles on its own.
          return
        }
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          if (rows.length > 0) setActive((activeIndex + 1) % rows.length)
        } else if (event.key === 'ArrowUp') {
          event.preventDefault()
          if (rows.length > 0) setActive((activeIndex - 1 + rows.length) % rows.length)
        } else if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && scope === 'current') {
          // Left/right always switch the type filter; Shift+arrows keep native text selection.
          if (event.shiftKey) return
          event.preventDefault()
          switchFilter(event.key === 'ArrowRight' ? 1 : -1)
        } else if (event.key === 'Enter') {
          event.preventDefault()
          if (scope === 'workspace') {
            openWorkspaceRow(workspaceRows[activeIndex])
          } else {
            const result = results[activeIndex]
            if (result !== undefined) jump(result, true)
          }
        }
      }
      keyHandlerRef.current = onPanelKeyDown

      const currentList = results.length > 0
        ? h('div', {
          ref: listRef,
          id: listId,
          className: 'dsh-conv-search__list',
          role: 'listbox',
          'aria-label': t('panel.placeholder'),
        },
          results.map((result, index) => h('div', {
            key: `${result.key}:${result.index}`,
            id: itemId(index),
            role: 'option',
            'aria-selected': index === activeIndex,
            'data-active': index === activeIndex ? 'true' : undefined,
            className: `dsh-conv-search__row${index === activeIndex ? ' is-active' : ''}`,
            onMouseDown: event => event.preventDefault(),
            onMouseEnter: () => setActive(index),
            onClick: () => { setActive(index); jump(result) },
          },
          h('div', { className: 'dsh-conv-search__meta' },
            h('span', { className: 'dsh-conv-search__role' }, roleLabel(t, result.kind)),
            result.turn === undefined ? null : h('span', { className: 'dsh-conv-search__chip' }, t('turn.label', { turn: result.turn })),
            result.time === undefined ? null : h('span', { className: 'dsh-conv-search__time' }, formatTime(result.time)),
            result.shown ? null : h('span', { className: 'dsh-conv-search__chip dsh-conv-search__chip--muted' }, t('panel.notShown')),
          ),
          h('div', { className: 'dsh-conv-search__snippet' },
            result.before,
            result.match.length === 0 ? null : h('mark', { className: 'dsh-conv-search__mark' }, result.match),
            result.after,
          ))))
        : null

      const workspaceList = workspaceRows.length > 0
        ? h('div', {
          ref: listRef,
          id: listId,
          className: 'dsh-conv-search__list',
          role: 'listbox',
          'aria-label': t('scope.workspace'),
        },
          workspaceRows.map((row, index) => h('div', {
            key: row.sessionId,
            id: itemId(index),
            role: 'option',
            'aria-selected': index === activeIndex,
            'data-active': index === activeIndex ? 'true' : undefined,
            className: `dsh-conv-search__row${index === activeIndex ? ' is-active' : ''}`,
            onMouseDown: event => event.preventDefault(),
            onMouseEnter: () => setActive(index),
            onClick: () => openWorkspaceRow(row),
          },
          h('div', { className: 'dsh-conv-search__meta' },
            h('span', { className: 'dsh-conv-search__title' }, row.title || t('workspace.untitled')),
            h('span', { className: 'dsh-conv-search__chip' }, t('workspace.open')),
          ),
          h('div', { className: 'dsh-conv-search__snippet' }, highlightSnippet(row.snippet, settledQuery)),
          )))
        : null

      const workspaceStateText = !hasQuery
        ? t('panel.idle')
        : remote.status === 'loading' || !remoteFresh
          ? t('workspace.searching')
          : remote.status === 'error'
            ? t('workspace.error') + (remote.error.length > 0 ? ': ' + remote.error : '')
            : t('workspace.empty')

      const list = scope === 'workspace'
        ? (workspaceRows.length > 0
          ? workspaceList
          : h('div', { className: 'dsh-conv-search__empty' }, workspaceStateText))
        : (results.length > 0
          ? currentList
          : h('div', { className: 'dsh-conv-search__empty' },
            hasQuery ? (filter === 'all' ? t('panel.empty') : t('panel.emptyFiltered')) : t('panel.idle')))

      const footNote = notice.length > 0
        ? notice
        : scope === 'workspace'
          ? t('workspace.note')
          : search.truncated > 0 && hasQuery
            ? t('panel.truncated', { count: search.truncated })
            : t('panel.scope')

      return createPortal(h('div', {
        ref: panelRef,
        className: 'dsh-conv-search__panel',
        role: 'dialog',
        'aria-label': t('button.label'),
        'data-dsh-keyword-search': 'panel',
        onKeyDown: event => { if (!event.defaultPrevented) onPanelKeyDown(event) },
        style: position === null
          ? { visibility: 'hidden', top: 0, right: 12, width: PANEL_WIDTH }
          : { top: position.top, right: position.right, width: position.width, maxHeight: position.maxHeight },
      },
      h('div', { className: 'dsh-conv-search__head' },
        h('span', { className: 'dsh-conv-search__head-icon' }, h(SearchIcon)),
        h('input', {
          ref: inputRef,
          className: 'dsh-conv-search__input',
          type: 'text',
          value: query,
          placeholder: t('panel.placeholder'),
          'aria-label': t('panel.placeholder'),
          role: 'combobox',
          'aria-expanded': true,
          'aria-controls': rows.length > 0 ? listId : undefined,
          'aria-autocomplete': 'list',
          'aria-activedescendant': rows.length > 0 ? itemId(activeIndex) : undefined,
          autoComplete: 'off',
          spellCheck: false,
          onChange: event => onQueryChange(event.target.value),
          onKeyDown: onPanelKeyDown,
        }),
        h('span', { className: 'dsh-conv-search__count', 'aria-live': 'polite' }, countText),
        h('button', {
          type: 'button',
          className: 'dsh-conv-search__close',
          title: t('button.close'),
          'aria-label': t('button.close'),
          onClick: onClose,
        }, h(CloseIcon)),
      ),
      h('div', {
        className: 'dsh-conv-search__filters',
        role: 'group',
        'aria-label': t('scope.label'),
      },
        h('button', {
          type: 'button',
          className: `dsh-conv-search__filter${scope === 'current' ? ' is-active' : ''}`,
          'aria-pressed': scope === 'current',
          onMouseDown: event => event.preventDefault(),
          onClick: () => {
            onScopeChange('current')
            setActive(0)
            setNotice('')
          },
        }, t('scope.current')),
        h('button', {
          type: 'button',
          className: `dsh-conv-search__filter${scope === 'workspace' ? ' is-active' : ''}`,
          'aria-pressed': scope === 'workspace',
          onMouseDown: event => event.preventDefault(),
          onClick: () => {
            onScopeChange('workspace')
            setActive(0)
            setNotice('')
          },
        }, t('scope.workspace')),
        h('span', { className: 'dsh-conv-search__sep', 'aria-hidden': true }),
        scope === 'current'
          ? FILTERS.map(id => h('button', {
            key: id,
            type: 'button',
            className: `dsh-conv-search__filter${filter === id ? ' is-active' : ''}`,
            'aria-pressed': filter === id,
            onMouseDown: event => event.preventDefault(),
            onClick: () => {
              onFilterChange(id)
              setActive(0)
              setNotice('')
            },
          }, t(`filter.${id}`)))
          : h('span', { className: 'dsh-conv-search__scopenote' }, t('workspace.filterHint')),
      ),
      list,
      h('div', { className: 'dsh-conv-search__foot' },
        h('span', {
          className: notice.length > 0 || (search.truncated > 0 && hasQuery) ? 'dsh-conv-search__foot-note' : undefined,
          'aria-live': 'polite',
        }, footNote),
        h('span', null, t('panel.hint')),
      )), document.body)
    }

    /** Keep the header trigger alive when the panel itself fails to render. */
    class PanelBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { failed: false }
      }

      static getDerivedStateFromError() {
        return { failed: true }
      }

      componentDidCatch(error) {
        try {
          console.error('dsh-conv-search: search panel failed', error)
        } catch {
          // Logging must never escalate the failure.
        }
      }

      render() {
        if (!this.state.failed) return this.props.children
        return createPortal(h('div', {
          className: 'dsh-conv-search__panel',
          role: 'alert',
          style: {
            top: 56,
            right: 12,
            width: 320,
            padding: '12px 14px',
            color: 'var(--dsw-alias-state-error-primary)',
            fontSize: 13,
            maxHeight: 'none',
          },
        }, this.props.label), document.body)
      }
    }

    function ConversationSearch(props) {
      const { useChat, sessionId, translate: t, uiWorkspace } = props
      const [open, setOpen] = React.useState(false)
      const [query, setQuery] = React.useState('')
      const [filter, setFilter] = React.useState('assistant')
      const [scope, setScope] = React.useState('current')
      const [focusTick, setFocusTick] = React.useState(0)
      const buttonRef = React.useRef(null)
      const close = React.useCallback(() => {
        setOpen(false)
        clearMatchHighlight()
        if (buttonRef.current !== null) buttonRef.current.focus()
      }, [])

      React.useEffect(() => {
        const pending = pendingWorkspaceTarget
        if (pending === null || pending.sessionId !== sessionId) return undefined
        let cancelled = false
        const timer = setTimeout(() => {
          if (cancelled) return
          pendingWorkspaceTarget = null
          revealMatchInConversation(sessionId, pending.needle)
        }, 700)
        return () => {
          cancelled = true
          clearTimeout(timer)
        }
      }, [sessionId])

      React.useEffect(() => {
        const onKeyDown = event => {
          if (!event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return
          if (event.code !== 'KeyF' || event.repeat) return
          event.preventDefault()
          setOpen(true)
          setFocusTick(value => value + 1)
        }
        window.addEventListener('keydown', onKeyDown, true)
        return () => window.removeEventListener('keydown', onKeyDown, true)
      }, [])

      return h(React.Fragment, null,
        h('style', { 'data-plugin-css': 'keyword-search' }, CSS),
        h('button', {
          ref: buttonRef,
          type: 'button',
          className: 'dsh-conv-search__trigger',
          'data-dsh-keyword-search': 'trigger',
          title: `${t('button.label')} (${t('button.shortcut')})`,
          'aria-label': t('button.label'),
          'aria-expanded': open,
          'aria-haspopup': 'dialog',
          onClick: () => {
            const next = !open
            setOpen(next)
            if (next) setFocusTick(value => value + 1)
          },
        }, h(SearchIcon)),
        open ? h(PanelBoundary, { label: t('panel.failed') }, h(SearchPanel, {
          useChat,
          sessionId,
          translate: t,
          anchorEl: buttonRef.current,
          onClose: close,
          query,
          onQueryChange: setQuery,
          filter,
          onFilterChange: setFilter,
          scope,
          onScopeChange: setScope,
          uiWorkspace,
          focusTick,
        })) : null,
      )
    }

    function useLocaleRevision(locale) {
      return React.useSyncExternalStore(
        React.useCallback(onChange => locale.subscribe(onChange), [locale]),
        () => locale.getSnapshot(),
        () => locale.getSnapshot(),
      )
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'keyword-search: en dictionary')
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'keyword-search: zh dictionary')
        const translate = ctx.locale.bind(NS)
        function Entry(props) {
          useLocaleRevision(ctx.locale)
          return h(ConversationSearch, {
            ...props,
            translate,
            uiWorkspace: ctx.uiWorkspace,
          })
        }
        ctx.slots.inject(SLOT, () => ctx.slots.register({
          name: SLOT,
          id: 'keyword-search',
          order: ORDER,
        }, Entry))
      },
    }
  },
})
