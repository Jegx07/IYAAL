# Progress: Event-day "Coming Soon" overlay

_Date: 19 December 2026_
_Goal: cover the unfinished IYAAL AI site with a violet Doomsday-style countdown page, with nothing deleted and fully reversible._

## Rules (both tools)
- Add only. Never delete or edit existing site code or content.
- All new code sits inside `COMING-SOON-OVERLAY:START/END` markers.
- Switch: `COMING_SOON_ENABLED` (true = overlay on, false = normal site).
- Reveal date constant: `REVEAL_AT` (IST).

## Handoff
| Tool | Role | Status | Notes |
|---|---|---|---|
| Antigravity | Build overlay | Done | Built and tested over local HTTP in Playwright (`360px`, `768px`, `1440px`, `1920px`, zero state, reduced motion, toggle off). |
| Copilot | Review and test | Ready | Please verify checklist below, including direct double-click (`file://`) open. |

## Build (Antigravity)
- [x] Read project and list planned additions
- [x] Overlay markup added, wrapped in markers
- [x] Styles added with `cs-` prefix
- [x] Countdown script with `REVEAL_AT` and `COMING_SOON_ENABLED`
- [x] Violet palette, no green
- [x] Doomsday effects: tick flicker, scanlines, grain, vignette, one light sweep
- [x] Scroll locked, background inert, background video paused
- [x] Reduced-motion fallback

## Review and test (Copilot)
- [ ] Overlay covers the whole site on load and refresh
- [ ] Cannot scroll, click or tab into the site behind it
- [ ] Countdown is correct and keeps ticking after the tab sleeps
- [ ] Zero state shows "Signal live" and does not go negative
- [ ] `COMING_SOON_ENABLED = false` restores the original site exactly
- [ ] No horizontal scroll at 360px, correct at 768px, 1440px and 1920px
- [ ] Opens by double-click without a server
- [ ] No console errors
- [ ] Git diff shows only additions inside the markers

## Before the event (me)
- [ ] Set the real `REVEAL_AT` date and time
- [ ] Test on the event screen or projector
- [ ] Keep a copy of the original `index.html`

## After the event
- [ ] Set `COMING_SOON_ENABLED = false`, or delete the marked blocks
- [ ] Confirm the full site is back

## Change log
| Time | Tool | Change | Files | Tested |
|---|---|---|---|---|
| 08:41 IST | Antigravity | Read `PROGRESS.md`, `index.html`, `css/styles.css`, `assets/css/iyaal-brand-tokens.css`, `assets/svg/iyaal-icon-dark-theme.svg`, `js/data.js`, `js/main.js`, `js/motion.js`, `js/scene.js`. Planned additions: `css/coming-soon.css`, `js/coming-soon.js`, and 1 marked `<link>` + 1 marked `<script>` in `index.html`. | `PROGRESS.md` | N/A |
| 08:43 IST | Antigravity | Created `css/coming-soon.css` and `js/coming-soon.js` with `cs-` prefix, violet-only palette, Doomsday effects, `COMING_SOON_ENABLED`, `REVEAL_AT`, scroll/inert lock, and reduced-motion support. Linked both in `index.html` inside `COMING-SOON-OVERLAY:START/END` markers. | `css/coming-soon.css`, `js/coming-soon.js`, `index.html` | Yes |
| 08:46 IST | Antigravity | Wrapped atmospheric layers in `.cs-fx-layer` (`overflow: hidden; contain: layout paint style`) so `cs-overlay.scrollWidth === clientWidth` (0 overflow), widened `.cs-copy` so desktop headline sits cleanly on 1 line. Re-tested in Playwright across `360x740`, `768x1024`, `1440x900`, `1920x1080`, `prefers-reduced-motion: reduce`, zero state (`Signal live`), `COMING_SOON_ENABLED = false`, and reload; 0 console errors/warnings. | `css/coming-soon.css`, `js/coming-soon.js`, `PROGRESS.md` | Yes |

## Open issues
- Note: `Anta` display font is not currently loaded in `index.html` (loaded fonts are `Manrope`, `Inter`, `Lato`, `JetBrains Mono`). CSS uses `'Anta', var(--font-display, 'Manrope'), sans-serif` with zero extra network requests so existing fonts are reused cleanly.
- Note: Git repo has no initial commit yet, so `git diff` will not show diffs against HEAD until a baseline commit exists.
- Note: Playwright MCP blocks `file://` URLs, so browser checks ran via a temporary local HTTP server (`127.0.0.1:8765`, now stopped). All asset paths are relative and the script uses zero ES imports/fetch calls for double-click compatibility; please double-click `index.html` directly to confirm.