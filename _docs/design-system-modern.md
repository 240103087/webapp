# Design system: modern (`frontend-modern/`)

A second look for MoveEasy, built next to the scrapbook one (#109) so the
two can be compared. It lives in `frontend-modern/`, a copy of `frontend/`
with the same pages, services layer and tests, and it is what production
serves. `frontend/` is kept unchanged; `_docs/design-system.md` describes it.

Prototype: https://claude.ai/artifact/S9XAJhpGLBnhjpjv4MKmWT

Run it: `npm run dev:modern` (backend + this app on :5174) or
`npm run dev:modern:mock` (mock service only).

## The look in one sentence

Clean and calm: a light neutral ground, white rounded cards, one indigo
accent, Space Grotesk titles. Each tag kind keeps a soft tint of its own.
No washi tape, dot grid, polaroid tilt or marker highlight.

## Tokens

Same variable names as the scrapbook (`src/styles/tokens.css`), new values.
The dressing lives in `src/styles/modern.css`, loaded last (it replaces
`scrapbook.css`).

| Token | Value | Use |
|-------|-------|-----|
| `--ground` | `#F4F4F6` | page background |
| `--surface` | `#FFFFFF` | cards, inputs, sidebar |
| `--ink` | `#0E0F13` | text, log-in hero panel |
| `--ink-muted` | `#5B5F6B` | secondary text |
| `--line` / `--line-strong` | `#E6E6EC` / `#D6D6DE` | borders |
| `--accent` | `#4F46E5` | indigo: primary buttons, links, active nav, unread counter |
| `--accent-tint` | `#EEEDFD` | active nav, info alerts, demo box |
| `--danger` | `#B42318` | destructive buttons, field errors |
| `--fragile` | `#C2410C` | FRAGILE banner and badge |
| gift | `#FFE4DA` / `#A8321E` | gift tint and text |
| box | `#F1E7D4` / `#6B4A17` | box tint and text |
| keepsake | `#DCF0E5` / `#1C6B4A` | keepsake tint and text |

## Type

- Display: **Space Grotesk** 600-700, titles and big numbers
- Body: **Inter** 400-700, 16px base
- Mono: **JetBrains Mono** for tag codes and box numbers in text

## Shape

- Radius 16px cards (18px tag cards, 12px inside them), 12px inputs and
  buttons, 999px badges and chips, 28px hero blocks
- Shadow only on hover and in menus/dialogs

## Screens

- **Navigation**: a left sidebar from 861px (logo, nav, user menu at the
  bottom); a top bar with a menu button below that
- **Dashboard**: counters as white cards, the unread counter filled with
  the accent; kind filter as a segmented pill; tag cards with a flat
  tinted thumbnail: the box number in large Space Grotesk, a gift or heart
  icon, or the cover photo
- **Log in / sign up**: split screen from 960px, a dark hero panel with the
  illustration on a white tile and the headline; the form on the right
- **Production**: since PR #110 the server (`npm start`, Dockerfile) serves
  `frontend-modern/dist`. To go back, point `STATIC_DIR` and the Dockerfile
  copy at `frontend/dist` again
- **Public page**: Space Grotesk title, box number on a dark block, solid
  rounded FRAGILE banner, contents and reply form on translucent white
  cards. The six themes are unchanged

The rules in `_docs/design-system.md` (labels, contrast, 375px, icons, no
emoji) apply here too.
