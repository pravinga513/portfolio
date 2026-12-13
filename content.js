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
      "id": "chai-piyo",
      "title": "Chai Piyo Biscuit Khao",
      "filter": "Game development",
      "category": "Mobile game",
      "badge": "⬇️ 30,000+ Play Store Downloads",
      "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80",
      "alt": "Chai Piyo Biscuit Khao mobile game",
      "link": "https://games.pg513.in",
      "linkText": "Visit games portfolio",
      "description": "A parody mobile game inspired by TMKOC that crossed 30,000 downloads on Google Play — one of the earliest games published under Games513.",
      "features": [
        "30,000+ installs on Google Play",
        "Published under the Games513 label",
        "Lightweight 2D gameplay",
        "Built with GDevelop"
      ],
      "tags": ["GDevelop", "Android", "Google Play"]
    },
    {
      "id": "games513",
      "title": "Games513 | Game Portfolio",
      "filter": "Game development",
      "category": "Game studio",
      "badge": "🕹️ Games513 Studio",
      "image": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=700&q=80",
      "alt": "Games513 game portfolio",
      "link": "https://games.pg513.in",
      "linkText": "Visit games portfolio",
      "description": "The collection of games published under Games513 — including Mr. Driving (my first 3D game), Flappy Bird experiments, Pets (a 2D puzzle-platformer game-jam entry) and Birdy.",
      "features": [
        "5+ games shipped",
        "Google Play and itch.io releases",
        "2D and 3D projects",
        "Game jam participation"
      ],
      "tags": ["GDevelop", "Godot", "Play Store", "itch.io"]
    },
    {
      "id": "games513-channel",
      "type": "link",
      "title": "Games513 | YouTube Channel",
      "filter": "Game development",
      "category": "YouTube channel",
      "badge": "📺 Videos from Games513",
      "icon": "logo-youtube",
      "coverLabel": "Games513 on YouTube",
      "alt": "Games513 YouTube channel",
      "link": "https://www.youtube.com/@Pravinga513",
      "linkText": "Open channel",
      "description": "The video side of Games513 — devlogs, gameplay and experiments from the games I build, published on YouTube.",
      "tags": ["Devlogs", "Gameplay", "YouTube"]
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
