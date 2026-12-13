# Project Instructions

## Working agreement

- **Always commit changes.** After completing any edit or group of related edits, create a git commit before reporting back to the user. Never leave working-tree changes uncommitted.
- Use clear, descriptive commit messages (prefix with what changed, e.g. `UX:`, `Fix:`, `feat:`).
- Do not push to GitHub unless the user explicitly asks.

## Project

Personal portfolio of Pravin Gaikwad — a single self-contained page: `index.html`.

- Static site, no build step, no dependencies to install.
- All CSS is inlined in a `<style>` block in `<head>`; all JS is inlined in a `<script>` block before `</body>`.
- Deployed via GitHub Pages from the `main` branch.
- Repository: https://github.com/pravinga513/portfolio

## Conventions

- Theme colors must go through the CSS custom properties in `:root` (dark) and `html[data-theme="light"]` (light). Do not hardcode colors in new rules.
- Navigation is hash-based (`#about`, `#resume`, `#portfolio`, `#contact`) and driven by `data-nav-link` / `data-page` attributes.
- The sidebar identity card stays on every page; on stacked layouts (under 1250px) its contact details fold open on About and Contact and collapse on Resume and Portfolio.
- Project screenshots open in the built-in image viewer (`[data-image-viewer]`): the dialog hero has an expand button and any README image is clickable. Do not replace it with `window.open`.
- Respect `prefers-reduced-motion` for any new animation.
- Line endings: the repo stores CRLF; keep `core.autocrlf=false` locally so diffs stay clean.

## Project content lives in `content.js`

The portfolio cards and the detail popup are rendered from `content.js` — edit that
file, not `index.html`, to change project copy, order, links, tags or images.

```js
window.PORTFOLIO_DATA = {
  "projects": [
    {
      "id": "dv-one",                       // unique, used by card + popup
      "title": "DV ONE | Aviation Institute Management",
      "filter": "Applications",             // filter button it belongs to
      "category": "Desktop application",    // shown inside the popup
      "badge": "🖥️ JavaFX Desktop System",
      "image": "https://…/dashboard.png",   // fallback cover (see below)
      "alt": "DV ONE dashboard",
      "link": "https://github.com/pravinga513",
      "linkText": "View on GitHub",
      "repo": { "slug": "pravinga513/DV-One", "branch": "main" },  // optional
      "type": "link",                       // optional: card opens `link`, no popup
      "icon": "cube-outline",               // optional plate icon when there is no image
      "coverLabel": "3D renders",           // optional plate caption
      "description": "…",
      "features": ["…", "…"],
      "tags": ["Java", "JavaFX"]
    }
  ]
};
```

- Filter buttons are generated from the `filter` values present in the data, so a new
  category needs no markup change.
- A new project is one more object in the array; order in the file is order on the page.
- Values are plain text — the renderer escapes them, so HTML in a string is shown literally.
- Fallback: if `content.js` fails to load, the portfolio section prints a short
  "content could not be loaded" line instead of breaking the page.

### Cards that are not projects

Two kinds of card break the "opens the detail popup" rule:

- `"type": "link"` — a channel, playlist or other outside destination. The card opens
  `link` directly in a new tab (and is skipped by the popup's prev/next walk). Used by
  the Games513 YouTube channel card.
- no `image` at all — the cover becomes a branded plate (an ionicon plus
  `coverLabel`, both themable through CSS variables). Used by "3D Work & Misc".

A card image that fails to load (missing local file, rate-limited raw host) falls back
to the same plate, so a broken cover never shows a broken-image icon. Drop render files
into `assets/3d/` and set `"image": "assets/3d/<file>"` to replace a plate with a real
cover.

### Why a `.js` file and not `fetch("content.json")`

`fetch` of a local file is blocked by the browser when `index.html` is opened from disk
(`file://`), which is how the site is previewed locally. A `<script src="content.js">`
works over `file://`, on GitHub Pages, and offline. The file is JSON wrapped in one
assignment, so the contents stay pure JSON.

## Project READMEs

Project copy is not maintained in `index.html`. Each project card opens a dialog that
fetches `https://raw.githubusercontent.com/<slug>/<branch>/README.md` — so editing a
README updates the site with no code change and no deploy.

`content.js` routes a project to its README with:

```js
repo: { slug: "pravinga513/DV-One", branch: "main" }
```

To control what the dialog shows, put this HTML comment at the very top of the README
(GitHub hides it from visitors):

```html
<!-- portfolio
title: DV ONE | Aviation Institute Management
category: Desktop application
badge: JavaFX Desktop System
summary: One or two sentences a visitor understands.
tags: Java, JavaFX, SQLite
link: https://example.com
linktext: Visit live site
hide: Tech Stack, Roadmap
-->
```

- Every key is optional; anything omitted falls back to the entry in `projectDetails`.
- `hide` drops whole sections by heading name (defaults already drop "Getting Started",
  "Installation", "Build", "License", "Author", "Repository Screenshots", …).
- Any other HTML comment in the README is stripped too, which is the escape hatch for
  hiding a caveat paragraph or an internal note while keeping it in the repo.
- If the fetch fails (no README, offline, rate limit) the dialog silently falls back to
  the hand-written `features` list — projects are never blank.

### The cover is the README's first picture

The card cover and the popup hero come from the first image in the README, so a project
never needs its cover set by hand:

- Markdown `![alt](path)` and HTML `<img src="…">` both count; relative paths resolve
  against `raw.githubusercontent.com/<slug>/<branch>/`.
- Badges are skipped (shields.io, `.svg`, badge hosts), so the first real screenshot wins.
- `image` in `content.js` is only displayed when the repo has no README screenshot (or
  the README cannot be fetched). Prefer fixing the README over hardcoding a URL.
- READMEs are prefetched one at a time after the page becomes idle and cached for the
  session, so the dialog opens instantly and GitHub sees one request per repo.

## Resume variants live in `resume.js`

The Resume page has a picker with one option per target role. Adding or editing a
variant is a data change in `resume.js`, not a markup change in `index.html`:

```js
window.RESUME_DATA = {
  "default": "web",
  "variants": [
    {
      "id": "web",
      "label": "Web Developer",             // switcher button text
      "icon": "code-slash-outline",         // ionicons name
      "role": "Web Developer",              // under the name in the header
      "summary": "Two or three sentences.",
      "pdf": "assets/resumes/Pravin_Gaikwad_Web_Developer_Resume.pdf",
      "pdfLabel": "Download web résumé",    // button label + aria-label
      "projectsLabel": "View projects",     // label of the portfolio shortcut
      "projectsFilter": "Web development",  // filter applied on the Portfolio page
      "skills": [
        { "icon": "code-slash-outline", "title": "Frontend",
          "tags": "HTML5 · CSS3 · Tailwind", "level": 88 }
      ]
    }
  ]
};
```

- A variant swaps the role, summary, skills list, PDF link and the portfolio shortcut;
  the shared sections (education, experience, achievements) stay in `index.html` and
  never change.
- Each variant has its own skill set on purpose — the two resumes are split by what
  the role actually uses, so the lists should not overlap.
- `level` is 0–100 and drives both the percentage and the progress bar width.
- "View projects" does not list projects on the resume. It navigates to `#portfolio`
  and applies `projectsFilter` (one of the `filter` values in `content.js`, e.g.
  `Applications`, `Web development`). Leave `projectsFilter` out to hide the shortcut.
- The chosen variant is remembered in `localStorage` under `resumeVariant`; the picker
  falls back to `default` if that id no longer exists.
- PDFs sit in `assets/resumes/` so the `download` link works on `file://`, on GitHub
  Pages and offline. Keep the copied PDFs in sync with the source documents.
