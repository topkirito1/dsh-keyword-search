## 1.2.3

- **This chat opens on 助手 (assistant answers) by default**: the panel starts with the assistant type filter selected, so results come from reply text. Switch to 全部 / 你 / 工具 / 上下文 to search other content explicitly.
- Workspace scan reports **assistant replies only**: context injections, tool output and reasoning no longer surface as a session hit.


## 1.2.2

- The current-chat scope now searches the **reply text only**: reasoning blocks no longer produce result rows.
- Jumping to a match highlights every literal occurrence **inside the rendered message** with the CSS Custom Highlight API (falls back to the row flash when unavailable).

## 1.2.1

- Clicking a result row no longer moves the selection to the next row; only `Enter` advances.
- A cross-session hit now lands on the **last** matching visible row, so the final answer/table is reached instead of the earlier tool rows.
- The Host scan prefers a session's matching final assistant message (then user message, then tool result) for the result snippet.

# Changelog

## 1.2.0

- Workspace search now runs a **literal substring scan on the Host** (`sessionQuery.filterEvents`) through a same-origin endpoint, instead of the FTS token index. Chinese phrases without word separators — `安装dsh-market` inside `帮我安装插件dsh-market` — now match.
- The scan covers visible user/assistant messages (reasoning included) and tool results, newest session first, with a 4-second budget; one best match per session.
- New Host half (`index.js`) registers `GET /plugins/keyword-search/search`; the client half calls it with the page's own session cookie.
- The header trigger survives a failing panel (error boundary), and session titles no longer depend on a render-time slot hook.

## 1.1.0

- Add a **workspace-wide search scope**: the panel can search every session in the workspace through the Host's full-text index, one best match per session, and opens the target session when a result is clicked.
- Cross-session landing: after opening the target session, scroll to the first visible message that contains the query.
- Scope switch (This chat / All sessions) in the panel; the search scope persists while the panel is closed and reopened.
- Locale, README and metadata updated for the new scope.

## 1.0.0

- First public release.
- `Ctrl+F` search panel in the conversation header, with type filters and arrow-key filter switching.
- Jump to a match, expanding folded process content first and flashing the row.
- Panel stays open after `Enter`; the next `Enter` goes to the next match.
- Bilingual copy, theme tokens, no network access, no build step.

