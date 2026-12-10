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
- Respect `prefers-reduced-motion` for any new animation.
- Line endings: the repo stores CRLF; keep `core.autocrlf=false` locally so diffs stay clean.

## Project content lives in GitHub READMEs

Project copy is not maintained in `index.html`. Each project card opens a dialog that
fetches `https://raw.githubusercontent.com/<slug>/<branch>/README.md` — so editing a
README updates the site with no code change and no deploy.

To route a project to its README, add to its entry in the `projectDetails` object:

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
