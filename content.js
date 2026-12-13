/* ==========================================================================
   Portfolio content — edit this file, not index.html
   ==========================================================================

   This file is plain JSON wrapped in one assignment so it can be loaded with a
   <script> tag. That matters: `fetch("content.json")` is blocked by the browser
   when index.html is opened as a local file (file://), which is how the site is
   usually previewed. A <script src> works locally, on GitHub Pages, and offline.

   Rules
   -----
   - `id`        unique; also used by the card and the detail popup
   - `filter`    the category button it belongs to ("Applications", "Web development",
                 "Game development", …). New values create a new filter button.
   - `image`     fallback cover. The real cover is the first picture in the project's
                  README, so set `image` only for projects without a README screenshot.
   - `repo`      optional: { slug: "user/repo", branch: "main" }. When set, the popup
                 renders that README (see AGENTS.md). Remove it to use `features`.
   - `type`      optional: "link" makes the card open `link` directly instead of
                  opening the detail popup. Use it for channels, playlists and other
                  destinations that are not a project of yours.
   - `icon`      optional ionicons name for the cover plate of a `type: "link"` card
                  with no `image` (default "link-outline").
   - `coverLabel` optional caption under that icon (defaults to `category`).
   - Strings support plain text only — no HTML.

   Order of the `projects` array is the order on the page.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  "projects": [
    {
      "id": "dv-one",
      "title": "DV ONE | Aviation Institute Management",
      "filter": "Applications",
      "category": "Desktop application",
      "badge": "🖥️ JavaFX Desktop System",
      "image": "https://raw.githubusercontent.com/pravinga513/DV-One/main/docs/screenshots/dashboard.png",
      "alt": "DV ONE dashboard — operational overview",
      "link": "https://github.com/pravinga513",
      "linkText": "View on GitHub",
      "repo": { "slug": "pravinga513/DV-One", "branch": "main" },
      "description": "A management application for an aviation academy, covering student records, batches and the day-to-day administrative workflow — backed by a local SQLite database through Hibernate.",
      "features": [
        "Student, batch and record management",
        "Database-driven workflows with Hibernate ORM",
        "Modular JavaFX interface",
        "AI-assisted implementation and debugging"
      ],
      "tags": ["Java", "JavaFX", "Hibernate", "SQLite"]
    },
    {
      "id": "pros",
      "title": "PrOS | Personal Operating System",
      "filter": "Applications",
      "category": "Web application / PWA",
      "badge": "🧩 Modular Productivity PWA",
      "image": "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=700&q=80",
      "alt": "PrOS Personal Operating System PWA",
      "link": "https://github.com/pravinga513",
      "linkText": "View on GitHub",
      "description": "A modular personal productivity system that brings tasks, habits, goals, finances and notes into a single installable app with offline-first storage and cloud sync.",
      "features": [
        "Tasks, habits and goal tracking",
        "Finance and daily activity modules",
        "Offline storage with IndexedDB and localStorage",
        "Cloud sync through Firebase",
        "Installs as a PWA"
      ],
      "tags": ["JavaScript", "Firebase", "IndexedDB", "PWA"]
    },
    {
      "id": "timetable",
      "title": "Class Timetable & Event Reminder System",
      "filter": "Web development",
      "category": "Web application",
      "badge": "🏆 2nd Place · SM Techno Vanza 2K26",
      "image": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80",
      "alt": "Class Timetable and Event Reminder System",
      "link": "https://smj.pg513.in",
      "linkText": "Visit live site",
      "repo": { "slug": "pravinga513/classManagement", "branch": "main" },
      "description": "A college communication platform built with a teammate. Students check class timetables and college events, and get browser push notifications when the schedule changes.",
      "features": [
        "Live class timetable for students",
        "College event listings and updates",
        "Browser push notifications via OneSignal",
        "Content managed with Google Sheets and Apps Script",
        "2nd place — Web App Development, SM Techno Vanza 2K26"
      ],
      "tags": ["JavaScript", "Google Sheets", "Apps Script", "OneSignal"]
    },
    {
      "id": "glaims",
      "title": "Glaims | Free Game Discovery Platform",
      "filter": "Web development",
      "category": "Web application",
      "badge": "🎮 Free Game Discovery",
      "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=700&q=80",
      "alt": "Glaims free game discovery website",
      "link": "https://glaims.pg513.in",
      "linkText": "Visit live site",
      "description": "A discovery site for gamers that tracks free game giveaways across stores and keeps a running news feed, updating itself automatically.",
      "features": [
        "Aggregates free-to-claim games across platforms",
        "Automatic content refresh from live sources",
        "Gaming news pulled from the IGN RSS feed",
        "API-driven data via GamerPower"
      ],
      "tags": ["JavaScript", "GamerPower API", "IGN RSS", "Auto Updates"]
    },
    {
      "id": "webrtc",
      "title": "WebRTC Voicechat",
      "filter": "Web development",
      "category": "Web application",
      "badge": "🎙️ Peer-to-Peer Voice",
      "image": "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=700&q=80",
      "alt": "WebRTC browser voice chat application",
      "link": "https://mcvc.pg513.in",
      "linkText": "Visit live site",
      "description": "A browser-based voice chat that connects people directly, peer to peer, with no server relaying the audio.",
      "features": [
        "Real-time audio over WebRTC",
        "Direct peer-to-peer connection",
        "Runs entirely in the browser",
        "No install required"
      ],
      "tags": ["JavaScript", "WebRTC", "P2P", "Real-time"]
    },
    {
      "id": "games513-banner",
      "type": "banner",
      "title": "Games513",
      "filter": "Game development",
      "badge": "Games513",
      "icon": "globe-outline",
      "image": "https://raw.githubusercontent.com/pravinga513/portfolio/main/Upload/Games513%20Logo.png",
      "alt": "Games513 logo",
      "coverLabel": "Games513",
      "link": "https://games.pg513.in/",
      "linkTarget": "_blank",
      "description": "A creative studio making mobile games, web experiences, and game dev videos. Explore our games, watch devlogs, and follow the journey.",
      "social": [
        { "icon": "logo-youtube", "url": "https://youtube.com/@games513", "label": "YouTube" },
        { "icon": "logo-google-playstore", "url": "https://play.google.com/store/apps/dev?id=8375254045273886932&hl=en", "label": "Play Store" },
        { "icon": "logo-chrome", "url": "https://games513.itch.io/", "label": "itch.io" },
        { "icon": "logo-github", "url": "https://github.com/games513", "label": "GitHub" },
        { "icon": "globe-outline", "url": "https://games.pg513.in/", "label": "Website" }
      ],
      "showOnly": "Game development"
    },
    {
      "id": "games513-channel",
      "type": "link",
      "title": "Games513 | Video & Platforms",
      "filter": "Game development",
      "category": "Creative studio",
      "badge": "🕹️ Games513",
      "icon": "globe-outline",
      "coverLabel": "Games513",
      "alt": "Games513 creative studio banner",
      "link": "https://games.pg513.in/",
      "linkText": "View games portfolio",
      "description": "A creative studio making mobile games, web experiences, and game dev videos. Explore our games, watch devlogs, and follow the journey.",
      "features": [
        "Mobile games with 30,000+ downloads",
        "YouTube devlogs and gameplay videos",
        "Free games on itch.io",
        "Play Store and Google Play releases"
      ],
      "tags": ["GDevelop", "Godot", "YouTube", "itch.io", "Play Store"]
    },
    {
      "id": "three-d-work",
      "title": "3D Work & Misc",
      "filter": "3D & misc",
      "category": "3D artwork",
      "badge": "🧊 Blender & SketchUp",
      "icon": "cube-outline",
      "coverLabel": "3D renders",
      "alt": "3D renders and experiments",
      "link": "https://github.com/pravinga513",
      "linkText": "View on GitHub",
      "description": "Renders, models and one-off experiments — lighting studies and props built in Blender, layout scenes in SketchUp, and the odd idea that doesn't fit a category.",
      "features": [
        "Blender renders and lighting studies",
        "Hard-surface models and props",
        "SketchUp scene layouts",
        "Small side experiments"
      ],
      "tags": ["Blender", "SketchUp", "3D"]
    }
  ]
};
