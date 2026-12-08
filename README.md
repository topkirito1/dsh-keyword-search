# dsh-keyword-search

Keyword search inside the current conversation for [DeepSeek Harness](https://github.com/deepseek-ai) (DSH) — a magnifier button in the conversation header plus `Ctrl+F`, with type filters and jump-to-match.

DeepSeek Harness 当前对话内的关键词搜索：会话标题栏的放大镜按钮 + `Ctrl+F`，支持类型筛选，命中可直接跳转到消息（折叠内容会自动展开）。

## Features · 功能

- **`Ctrl+F` opens a search panel** focused on the input, and `Esc` closes it.
- **Type filters**: All / You / Assistant / Tool / Context / Other. Switch with the chips or `←` / `→` (plain arrows switch the filter without moving the caret; `Shift`+arrows still select text).
- **Live results** with role, turn, time and a highlighted snippet. `↑` / `↓` move the selection, `Enter` jumps and advances to the next match.
- **Jump expands folded content**: matches inside collapsed process groups or a folded turn are revealed (through the host's browser-find reveal) before scrolling, then the row flashes.
- **Panel stays open** after `Enter`, so you can walk through every hit.
- **Honest limits**: the footer says how many very long entries were only searched up to 200k characters, a match that cannot be revealed says so, and the search covers the loaded conversation only.
- **Bilingual** (follows the DSH locale), light/dark themes via `--dsw-alias-*` tokens, no network calls.

## Install · 安装

```bash
# npm
dsh plugin --profile desktop add dsh-keyword-search

# from GitHub (replace the owner with your GitHub user or the published repo owner)
dsh plugin --profile desktop add github:<owner>/dsh-keyword-search
```

Or in the DSH GUI: **Plugins → Add plugin** and enter `dsh-keyword-search`. Refresh the page after enabling; the button appears at the right of the conversation header, before the `…` menu.

## Usage · 使用

1. Open a session with messages, press `Ctrl+F` (or click the magnifier in the header).
2. Type a keyword — matches appear as you type, grouped by role.
3. Use the filter chips or `←` / `→` to narrow the type.
4. Click a result or press `Enter` to jump; the panel stays open, so `Enter` again goes to the next match. `Esc` closes.

## Scope & limits · 范围与限制

- Searches **the loaded conversation** only (scroll up to load older messages).
- Text comes from user/assistant messages, reasoning, tool names, arguments and outputs, context injections, notices, commands and summaries. System prompts and control rows are excluded.
- A single entry longer than 200k characters is searched only up to that limit; the footer reports how many.
- At most 150 results are listed (30 per message); the total count is capped at 5000 occurrences.
- Matching is case-insensitive substring matching (no regex or tokenization).
- Data is read in the browser only; nothing is sent anywhere. Disabling the plugin removes the button.

## Development · 开发

```bash
npm run check   # syntax check both halves
```

The bundle is plain JavaScript: `index.js` is a no-op Host half, `client.js` is the browser plugin (React, no build step), `cordis.patch.yml` inserts the row.

## License

[MIT](LICENSE)
