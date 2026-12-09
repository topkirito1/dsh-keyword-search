# Changelog

## 1.1.0

- Add a **workspace-wide search scope**: the panel can search every session in the workspace through the Host's full-text index, one best match per session, and opens the target session when a result is clicked.
- Cross-session landing: after opening the target session, scroll to the first visible message that contains the query.
- Scope switch (This chat / All sessions) in the panel; the search scope persists while the panel is closed and reopened.
- Harden the panel: session titles are read without an extra render hook, and a panel error no longer removes the header trigger (it shows a retry notice instead).
- Locale, README and metadata updated for the new scope.

## 1.0.0

- First public release.
- `Ctrl+F` search panel in the conversation header, with type filters and arrow-key filter switching.
- Jump to a match, expanding folded process content first and flashing the row.
- Panel stays open after `Enter`; the next `Enter` goes to the next match.
- Bilingual copy, theme tokens, no network access, no build step.
