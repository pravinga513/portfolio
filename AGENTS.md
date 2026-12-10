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
