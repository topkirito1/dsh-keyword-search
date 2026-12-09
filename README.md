# dsh-keyword-search

Keyword search for [DeepSeek Harness](https://github.com/deepseek-ai) (DSH): a magnifier in the conversation header plus `Ctrl+F`, with two scopes — the current chat, or every session in the workspace.

DeepSeek Harness 关键词搜索：会话标题栏的放大镜 + `Ctrl+F`，支持「当前对话 / 全部会话（整个工作区）」两种范围。

## Features

- **Two scopes**: **This chat** searches the loaded conversation (messages, reasoning, tool inputs/outputs) with type filters and jump-to-match; **All sessions** searches the workspace's session history through the Host's full-text index and shows the best match per session.
- **Type filters** (this chat): All / You / Assistant / Tool / Context / Other, switchable with `←` / `→` (plain arrows switch the filter without moving the caret; `Shift`+arrows still select text).
- **Jump to a match**: in this chat, folded process content is expanded before scrolling and the row flashes; for another session, the row opens that session and best-effort scrolls to the first visible message containing the query.
- **Panel stays open** after `Enter`, so you can walk through the current chat's hits.
- **Honest limits** in the footer: long entries searched only up to 200k characters, unrenderable matches reported, and "one best match per session" for workspace results.
- **Bilingual** (follows the DSH locale), light/dark themes via `--dsw-alias-*` tokens, no network calls.

## Install

```bash
# npm
dsh plugin --profile desktop add dsh-keyword-search

# from GitHub
dsh plugin --profile desktop add github:topkirito1/dsh-keyword-search
```

Or in the DSH GUI: **Plugins → Add plugin** and enter `dsh-keyword-search`. Refresh the page after enabling; the button appears at the right of the conversation header, before the `…` menu.

## Usage

1. Open a session, press `Ctrl+F` (or click the magnifier). The input is focused automatically.
2. Type a keyword. Switch **This chat / All sessions** at the top of the panel.
3. **This chat**: results list role, turn, time and a highlighted snippet. Use the type chips or `←` / `→` to narrow. Click a row or press `Enter` to jump; folded content expands first.
4. **All sessions**: each row is one session with its best matching snippet. Click a row (or `Enter`) to open that session; the matched message is scrolled to when it is already loaded.
5. `↑` / `↓` move, `Esc` closes. The panel stays open after `Enter`.

## Scope and limits

- **This chat** searches only the loaded conversation; scroll up to load older messages. System prompts and control rows are excluded.
- **All sessions** uses the Host's session full-text index, so a just-created message may not be indexed yet. One best match per session is shown.
- Opening another session does not guarantee the match is on screen: the chat loads in pages, and the automatic landing only applies to already-loaded messages.
- This chat: one entry over 200k characters is searched only up to that limit; at most 150 results (30 per message) and 5000 counted occurrences; case-insensitive substring matching (no regex or tokenization).
- Data is read locally; nothing is sent anywhere. Disabling the plugin removes the button.

## 中文说明

在对话头部按 `Ctrl+F` 打开搜索面板，顶部切换 **当前对话 / 全部会话**：

- **当前对话**：搜索已加载的消息、推理、工具入参与输出；可按类型筛选，`Enter` 跳转，折叠内容会自动展开；面板保持打开，可连续查看下一处。
- **全部会话**：检索整个工作区的历史会话，每个会话显示最匹配的一处，点击打开该会话（命中在已加载消息里时会自动滚动定位）。

限制：历史会话依赖 Host 全文索引，刚产生的内容可能尚未入索引；跨会话打开后，命中可能在更早的分页里，自动定位只对已加载消息生效。数据只在本地读取，停用插件后按钮消失。

## Development

```bash
npm run check   # syntax check both halves
```

The bundle is plain JavaScript: `index.js` is a no-op Host half, `client.js` is the browser plugin (React, no build step), `cordis.patch.yml` inserts the row.

## License

[MIT](LICENSE)
