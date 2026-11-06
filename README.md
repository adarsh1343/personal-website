# Adarsh Kessani — portfolio

A single-page portfolio built as a small glass "room": three floating panels
(About, Projects, Experience) that open into windows, a background-only
rainbow cursor trail, and supporting sections for skills, credentials and contact.

Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · Motion 12.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| All copy (bio, roles, projects, skills, links) | `src/content/*.ts` |
| Panel titles, subtitles and accent hues | `src/content/panels.ts` |
| Colors, glass materials, the room, window sizes | `src/app/globals.css` |
| Panel ⇄ window state, deep links, history | `src/components/stage/panel-stage.tsx` |
| The window morph and modal behavior | `src/components/stage/expanded-window.tsx` |
| Hover lift, lighting, recede | `src/components/stage/panel-slot.tsx` |
| Collapsed previews | `src/components/stage/previews.tsx` |
| Window contents | `src/components/windows/` |
| Cursor and rainbow trail | `src/components/effects/cursor-trail.tsx` |

## How the main pieces behave

- **Panels.** Hover (or keyboard focus) previews a panel: it lifts, leans
  toward the center and catches the light. Click, tap, Enter or Space opens it.
  The window grows out of the panel and shrinks back into it. Close it with the
  ✕ button, the backdrop, Escape, or the browser's Back button.
  `#about`, `#projects` and `#experience` are shareable deep links.
- **Rainbow trail.** Drawn on one canvas behind the interface. Every frame it
  erases the live outline of every element marked `data-trail-mask` (plus a
  margin wider than its blur), so it never shows on or through the glass.
  Add `data-trail-mask` to any new glass surface. It's off on touch devices
  and under reduced motion, and the native cursor stays if the script fails.
- **No JavaScript.** The panels are links to the same content rendered as
  ordinary page sections, so everything stays reachable.

## Before publishing

- **Résumé:** `public/Adarsh-Kessani-Resume.pdf` is a copy of `../career/A_Kessani_resume.pdf`
  (it includes your phone number). To update it, replace that file; to change
  the name or remove the links, edit `site.resume` in `src/content/site.ts`.
- **Headshot:** `public/headshot.jpg` is a crop of `../career/headshot.jpeg`.
  Replace or remove it via `site.headshot`.
