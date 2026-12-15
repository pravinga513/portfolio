# Pravin Gaikwad — Portfolio

Personal portfolio of **Pravin Gaikwad**, a web developer and aspiring software developer from Pune, India. It is a single self-contained static site: no build step, no framework and no bundler — just `index.html` with data files for projects and resume variants.

[Live Site](https://portfolio.pg513.in/) · [GitHub Repository](https://github.com/pravinga513/portfolio)

## Application Preview

![Portfolio home page with the sidebar identity card and About section](assets/readme/portfolio-home.png)

## Overview

The portfolio is a hash-based single-page site with four sections:

- **About** — introduction, what I build and key highlights.
- **Resume** — role-specific resume variants, skill bars and downloadable PDFs.
- **Portfolio** — filterable project cards with a detail dialog, screenshots and README content loaded from GitHub.
- **Contact** — contact details and social links.

The sidebar identity card stays visible across every section. On stacked layouts (under 1250px) it folds its contact details open on About and Contact and keeps them collapsed on Resume and Portfolio.

## Features

- **Single-page hash navigation** — `#about`, `#resume`, `#portfolio` and `#contact`, driven by `data-nav-link` / `data-page` attributes.
- **Data-driven projects** — cards, filter buttons and detail content are rendered from `content.js`; adding a project is one object in the array.
- **GitHub README sync** — project dialogs fetch the repo's `README.md` from `raw.githubusercontent.com`, render Markdown sections and fall back to hand-written details if the fetch fails.
- **Dynamic covers** — the card cover and dialog hero use the first non-badge image in the project README, with explicit fallbacks in `content.js`.
- **Built-in image viewer** — screenshots and README gallery images open in a dialog with an expand button and keyboard-friendly navigation instead of leaving the site.
- **Resume variants** — swap target roles, summaries, skill sets, PDF links and portfolio shortcuts from `resume.js`; the choice is remembered in `localStorage`.
- **Themable** — dark and light themes controlled through CSS custom properties.
- **Responsive layout** — adapts from the desktop dashboard layout to stacked mobile navigation.
- **Reduced-motion support** — animations respect `prefers-reduced-motion`.

## Tech Stack

| Area | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 with custom properties for themes |
| Logic | Vanilla JavaScript (ES6+) |
| Icons | Ionicons 5.5.2 (ES module + nomodule fallback) |
| Font | Poppins via Google Fonts |
| Project data | `content.js` (`window.PORTFOLIO_DATA`) |
| Resume data | `resume.js` (`window.RESUME_DATA`) |
| Hosting | GitHub Pages with custom domain (`CNAME`) |

## Project Structure

```text
Portfolio/
├── index.html        # Markup, inline styles and inline JavaScript
├── content.js        # Project cards, filters and detail copy
├── resume.js         # Resume variants, roles, skills and PDF paths
├── assets/
│   ├── 3d/           # 3D project renders
│   ├── logos/        # Project and channel logos
│   ├── paymentqr/    # Live paymentQR preview
│   ├── resumes/      # Downloadable resume PDFs
│   └── readme/       # README screenshots
├── CNAME             # Custom domain: portfolio.pg513.in
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── AGENTS.md         # Project conventions and contributor notes
```

## Content Workflow

### Projects (`content.js`)

Each entry in `window.PORTFOLIO_DATA.projects` describes one card:

```js
{
  "id": "paymentqr",
  "title": "paymentQR | UPI QR Generator",
  "filter": "Web development",
  "category": "Web utility",
  "badge": "💸 Instant UPI QR",
  "link": "https://pravinga513.github.io/paymentQR/",
  "linkText": "Visit live site",
  "tags": ["HTML", "JavaScript", "Tailwind CSS", "UPI", "QR Code"],
  "description": "A lightweight browser tool that turns any UPI ID and an optional amount into a scannable payment QR code.",
  "features": ["…"],
  "image": "assets/paymentqr/paymentqr-preview.png"
}
```

- Filter buttons are generated from the `filter` values in the data, so new categories need no markup change.
- A project with `repo: { slug, branch }` fetches its README from GitHub; the first real (non-badge) image in the README becomes the card cover.
- A README can override dialog fields with a hidden HTML comment at the top:

```html
<!-- portfolio
title: CivicGram | Civic Issue Reporting Platform
category: Web application
badge: Location-Based Civic Reporting
summary: One or two sentences about the project.
tags: JavaScript, Tailwind CSS, Supabase
link: https://pravinga513.github.io/CivicGram/
linktext: Visit live site
-->
```

- Projects with no project cover can use a branded plate (`icon` + `coverLabel`) instead.
- `"type": "link"` cards open their destination directly and are skipped by the dialog's previous/next navigation (used by the Games513 channel card).

### Resumes (`resume.js`)

Each variant in `window.RESUME_DATA.variants` defines a label, icon, role, summary, skill list, PDF path and optional portfolio shortcut (`projectsFilter`). The selected variant is stored in `localStorage` under `resumeVariant`; missing ids fall back to `default`.

## Run Locally

No build or install step is required.

```bash
git clone https://github.com/pravinga513/portfolio.git
cd portfolio
```

Open `index.html` directly in a browser. The data files are plain `<script>` includes, so the site also works from `file://` and offline. For a local server instead:

```bash
npx serve .
```

## Deployment

The site is deployed with GitHub Pages from the `main` branch and served on the custom domain configured in `CNAME` (`portfolio.pg513.in`).

## Author

**Pravin Gaikwad**

- Portfolio: [portfolio.pg513.in](https://portfolio.pg513.in/)
- GitHub: [@pravinga513](https://github.com/pravinga513)
- LinkedIn: [pravinga513](https://www.linkedin.com/in/pravinga513/)

---

*Portfolio — projects, resume variants and interactive project previews in one static page.*
