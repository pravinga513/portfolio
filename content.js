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
   - `link` / `linkText`  the dialog's primary action. For a project with more than one
                 destination (e.g. a game on several platforms), use `links` instead.
   - `links`     optional array of extra destinations rendered as buttons in the popup:
                 [{ "label": "Play on Google Play", "url": "https://…", "icon": "logo-google-playstore" }]
                 The first entry is the primary (gold) button, the rest are secondary.
                 `icon` is optional (defaults to "arrow-forward-outline" / "open-outline").
   - `gallery`   optional array of images shown as a thumbnail grid in the popup and
                 included in the fullscreen viewer:
                 [{ "src": "assets/logos/model-01.png", "alt": "Medical model 01" }]
                 Plain strings work too.
   - `repo`      optional: { slug: "user/repo", branch: "main" }. When set, the popup
                 renders that README (see AGENTS.md) and adds a Repository button.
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
      "link": "https://github.com/pravinga513/DV-One",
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
      "image": "https://raw.githubusercontent.com/pravinga513/PrOS/main/assets/screenshots/dashboard.png",
      "alt": "PrOS dashboard showing balance, pending tasks, habits, time worked and productivity",
      "link": "https://pros.pg513.in/",
      "linkText": "Visit live app",
      "repo": { "slug": "pravinga513/PrOS", "branch": "main" },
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
      "image": "https://raw.githubusercontent.com/pravinga513/classManagement/main/assets/screenshots/timetable.png",
      "alt": "Class Timetable and Event Reminder System timetable screen",
      "link": "https://smj.pg513.in/",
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
      "image": "https://raw.githubusercontent.com/pravinga513/Glaims/main/assets/screenshots/home.png",
      "alt": "Glaims home page showing featured free game giveaways and ending-soon cards",
      "link": "https://glaims.pg513.in/",
      "linkText": "Visit live site",
      "repo": { "slug": "pravinga513/Glaims", "branch": "main" },
      "description": "A game discovery hub that tracks free game giveaways across Steam, Epic Games, GOG and other stores, with a live gaming news reader, favorites, claimed-game stats and JSON data export/import.",
      "features": [
        "Live giveaway feed via GamerPower API with cached fallback",
        "Platform filters for Steam, Epic Games, GOG, itch.io, Xbox, PlayStation, Android and iOS",
        "Search, worth filter, sorting, hide-claimed toggle and Surprise Me pick",
        "Favorites, claimed tracking, recently viewed and a stats page",
        "IGN news reader with trending topics, reviews and category feeds",
        "Read-aloud text-to-speech, PDF export, JSON import/export and PWA install"
      ],
      "tags": ["JavaScript", "GamerPower API", "IGN RSS", "PWA"]
    },
    {
      "id": "civicgram",
      "title": "CivicGram | Civic Issue Reporting Platform",
      "filter": "Web development",
      "category": "Web application",
      "badge": "📍 Location-Based Civic Reporting",
      "image": "https://raw.githubusercontent.com/pravinga513/CivicGram/main/assets/screenshots/live-feed-desktop.png",
      "alt": "CivicGram live feed showing community civic reports",
      "link": "https://pravinga513.github.io/CivicGram/",
      "linkText": "Visit live site",
      "repo": { "slug": "pravinga513/CivicGram", "branch": "main" },
      "description": "A location-based civic engagement platform, built with a teammate for a college project, where citizens report public infrastructure issues with photo evidence, GPS and timestamps and explore them on an interactive map.",
      "features": [
        "GPS- and timestamp-tagged photo reports",
        "Interactive Leaflet map of reported issues",
        "Community live feed with upvotes, comments and saves",
        "User profiles, follows and report management",
        "Supabase authentication and PostgreSQL backend",
        "Responsive interface with Indigo and Emerald themes plus dark mode"
      ],
      "tags": ["JavaScript", "Tailwind CSS", "Supabase", "Leaflet", "PostgreSQL"]
    },
    {
      "id": "paymentqr",
      "title": "paymentQR | UPI QR Generator",
      "filter": "Web development",
      "category": "Web utility",
      "badge": "💸 Instant UPI QR",
      "image": "assets/paymentqr/paymentqr-preview.png",
      "alt": "UPI QR Generator app showing a generated QR code for a UPI ID",
      "link": "https://pravinga513.github.io/paymentQR/",
      "linkText": "Visit live site",
      "repo": { "slug": "pravinga513/paymentQR", "branch": "main" },
      "description": "A lightweight browser tool that turns any UPI ID and an optional amount into a scannable payment QR code, ready to download as a PNG.",
      "features": [
        "Validates the UPI ID before generating",
        "Optional amount adds the price to the payment link",
        "Builds a standard upi://pay link with qrcodejs",
        "Download the generated QR code as a PNG",
        "Runs entirely in the browser, no backend required"
      ],
      "tags": ["HTML", "JavaScript", "Tailwind CSS", "UPI", "QR Code"]
    },
    {
      "id": "greenhouse",
      "title": "Greenhouse Management System",
      "filter": "Web development",
      "category": "Web application",
      "badge": "🌱 Plant & Fruit Storefront + Admin",
      "image": "https://raw.githubusercontent.com/pravinga513/GreenHouseProject/main/assets/screenshots/home.png",
      "alt": "Greenhouse Management System home page with hero banner and featured products",
      "link": "https://pravinga513.github.io/GreenHouseProject/",
      "linkText": "Visit live site",
      "repo": { "slug": "pravinga513/GreenHouseProject", "branch": "main" },
      "description": "A static greenhouse storefront with a fruit, plant and flower catalogue, cart and billing flow, browser-local user accounts and an admin dashboard for order management, all stored in IndexedDB.",
      "features": [
        "Fruit, plant and flower catalogue with INR prices",
        "Persistent cart and billing flow with order saving",
        "Local user registration and login in IndexedDB",
        "Admin dashboard for orders, status updates and JSON export/import",
        "Responsive multi-page static site"
      ],
      "tags": ["HTML", "CSS", "JavaScript", "IndexedDB"]
    },
    {
      "id": "games513-banner",
      "type": "banner",
      "title": "Games513",
      "filter": "Games513",
      "icon": "globe-outline",
      "image": "assets/logos/Games513%20Logo.png",
      "alt": "Games513 logo",
      "coverLabel": "Games513",
      "link": "https://games.pg513.in/",
      "linkTarget": "_blank",
      "description": "A creative studio making mobile games, web experiences, and game dev videos. Explore our games, watch devlogs, and follow the journey.",
      "social": [
        { "icon": "logo-youtube", "url": "https://youtube.com/@games513", "label": "YouTube" },
        { "icon": "logo-google-playstore", "url": "https://play.google.com/store/apps/dev?id=8375254045273886932&hl=en", "label": "Play Store" },
        { "icon": "logo-itchio", "url": "https://games513.itch.io/", "label": "itch.io" },
        { "icon": "logo-github", "url": "https://github.com/games513", "label": "GitHub" },
        { "icon": "globe-outline", "url": "https://games.pg513.in/", "label": "Website" }
      ],
      "showOnly": "Games513"
    },
    /* ============== GAMES513 GAMES ============== */
    {
      "id": "tic-tac-toe-multiplayer",
      "title": "Tic Tac Toe Multiplayer",
      "filter": "Games513",
      "category": "Browser & mobile game",
      "badge": "⭕❌ P2P Multiplayer Board Game",
      "image": "assets/games/tic-tac-toe-multiplayer.jpg",
      "alt": "Tic Tac Toe Multiplayer glowing neon board with X and O marks",
      "link": "https://games513.itch.io/tic-tac-toe-multiplayer",
      "linkText": "Play on itch.io",
      "links": [
        { "label": "Play on itch.io", "url": "https://games513.itch.io/tic-tac-toe-multiplayer", "icon": "logo-itchio" },
        { "label": "Play on Google Play", "url": "https://play.google.com/store/apps/details?id=games.pg513.tictactoe", "icon": "logo-google-playstore" }
      ],
      "description": "Classic Tic Tac Toe upgraded with live peer-to-peer multiplayer rooms, in-game voice chat, emoji reactions and a strategy-coaching AI — playable in the browser or on Android.",
      "features": [
        "Online multiplayer with private 6-character room codes",
        "In-game voice chat with live mic status and mute controls",
        "Emoji reactions and instant rematch requests",
        "Offline AI with a strategy coach and hint highlights",
        "Local 2-player pass-and-play mode",
        "Responsive layout with toggleable sound effects"
      ],
      "tags": ["GDevelop", "Multiplayer", "P2P", "Voice Chat", "AI", "HTML5", "Android"],
      "gallery": [
        { "src": "assets/games/tic-tac-toe-multiplayer-2.jpg", "alt": "Tic Tac Toe Multiplayer online room showing the room code, players and voice chat controls" },
        { "src": "assets/games/tic-tac-toe-multiplayer-3.jpg", "alt": "Tic Tac Toe Multiplayer offline AI game with the strategy tip and hint button" }
      ]
    },
    {
      "id": "soul-swap-safari",
      "title": "Soul Swap Safari",
      "filter": "Games513",
      "category": "Browser game",
      "badge": "🦁 Puzzle Platformer",
      "image": "assets/games/soul-swap-safari.jpg",
      "alt": "Soul Swap Safari title screen with the animal logo and Play button",
      "link": "https://games513.itch.io/soul-swap-safari",
      "linkText": "Play on itch.io",
      "description": "Take control over creatures and use their abilities to solve puzzles in this GDevelop-powered platformer featured in the GDevelop BIG Game Jam #8.",
      "features": [
        "Puzzle-platformer mechanics with creature possession",
        "GDevelop engine with HTML5 export",
        "Featured in GDevelop BIG Game Jam #8",
        "Playable directly in the browser"
      ],
      "tags": ["GDevelop", "Puzzle", "Platformer", "HTML5"],
      "gallery": [
        { "src": "assets/games/soul-swap-safari-2.jpg", "alt": "Soul Swap Safari gameplay — aiming at a creature to take control of it" },
        { "src": "assets/games/soul-swap-safari-3.jpg", "alt": "Soul Swap Safari gameplay — platforming and swapping between creatures" }
      ]
    },
    {
      "id": "chai-piyo",
      "title": "Chai Piyo Biscuit Khao",
      "filter": "Games513",
      "category": "Mobile game",
      "badge": "🍪 Casual Game",
      "image": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_iKcDntWpZI8eBYxM9rYlJYGxVbgWp2i7FuoBrq5FISSUU76S5EGwa5hlJFJuwKniKyv9jcdCZej-lfqfeF_ZL473ZJWVIW0JyMU-st1YHvdCKEGIElqNkRpHyURgy7qHKPy5EPvetWhWXm4wNqmQdqii2nSs2R9430jQj0Cfl4ZPG9mwKGmQrB3f2Ezm/w400-h250-rw/c2.png",
      "alt": "Chai Piyo Biscuit Khao game banner",
      "link": "https://play.google.com/store/apps/details?id=games.pg513.cpbk",
      "linkText": "Play on Google Play",
      "description": "Catch falling chai cups and biscuits while dodging obstacles in this addictive casual game. 10,000+ players have enjoyed the chai and biscuit challenge!",
      "features": [
        "Simple left/right controls",
        "Score high by catching chai and biscuits",
        "Increasing difficulty with obstacle avoidance",
        "Perfect for quick entertainment sessions",
        "10,000+ downloads on Google Play"
      ],
      "tags": ["GDevelop", "Casual", "Mobile", "Android"]
    },
    {
      "id": "robon-2",
      "title": "Robon 2",
      "filter": "Games513",
      "category": "Mobile game",
      "badge": "🤖 Action Game",
      "image": "assets/games/robon-2.jpg",
      "alt": "Robon 2 title screen with the robot logo, high score and play button",
      "link": "https://play.google.com/store/apps/details?id=games.pg513.robon2",
      "linkText": "Play on Google Play",
      "description": "Robon 2 is a follow-up to the popular Robon series - a casual action game that challenges players with progressively difficult robot-themed puzzles and challenges.",
      "features": [
        "Casual action gameplay",
        "Progressive difficulty levels",
        "Robot-themed puzzles",
        "50+ downloads on Google Play",
        "September 2023 release"
      ],
      "tags": ["GDevelop", "Casual", "Action", "Android"],
      "gallery": [
        { "src": "assets/games/robon-2-gameplay.jpg", "alt": "Robon 2 gameplay — flying the robot between spikes to collect coins" }
      ]
    },
    {
      "id": "mr-driving",
      "title": "Mr. Driving",
      "filter": "Games513",
      "category": "Racing game",
      "badge": "🏎️ Racing",
      "image": "assets/games/mr-driving.jpg",
      "alt": "Mr. Driving title screen with the red car and game logo",
      "link": "https://play.google.com/store/apps/details?id=games.pg513.mrdriving",
      "linkText": "Play on Google Play",
      "description": "A racing game where players navigate through various tracks and challenges. Experience the thrill of driving and compete for the best times.",
      "features": [
        "Racing gameplay with multiple tracks",
        "Compete for best lap times",
        "March 2024 release",
        "More than 100 downloads"
      ],
      "tags": ["Racing", "Action", "Android"],
      "gallery": [
        { "src": "assets/games/mr-driving-2.jpg", "alt": "Mr. Driving gameplay — steering the red car down the road collecting coins" },
        { "src": "assets/games/mr-driving-3.jpg", "alt": "Mr. Driving gameplay — dodging traffic cones while collecting coins" }
      ]
    },
    {
      "id": "subway-swimmers",
      "title": "Subway Swimmers",
      "filter": "Games513",
      "category": "Action game",
      "badge": "🏊‍♂️ Endless Runner",
      "image": "https://play-lh.googleusercontent.com/8dWogOWln74yFeSBQe0MIGjuHleGpG6wtLbiotqcBN2nBzAiK_MjLGV5iOsO94odIVnQSZR1ettGt4t13bRiRw=s1200-rw",
      "alt": "Subway Swimmers game screenshot",
      "link": "https://play.google.com/store/apps/details?id=com.pikagames.endlessrunner",
      "linkText": "Play on Google Play",
      "description": "An endless runner game where players swim through subway tunnels. Compete for high scores in this fast-paced action title.",
      "features": [
        "Endless runner gameplay",
        "Subway-themed environments",
        "High score competition",
        "December 2025 release",
        "More than 100 downloads"
      ],
      "tags": ["Runner", "Action", "Endless", "Android"]
    },
    {
      "id": "3d-medical-models",
      "title": "Medical 3D Models",
      "filter": "3D & misc",
      "category": "3D medical visualization",
      "badge": "🏥 Medical Models",
      "image": "assets/logos/Medical-Model-01.png",
      "alt": "3D medical anatomical model",
      "link": "#",
      "linkText": "View models",
      "description": "A collection of 3D medical models created in Google SketchUp and rendered with V-Ray for educational purposes, featuring detailed anatomical structures and multiple viewing angles.",
      "features": [
        "Human anatomy visualizations",
        "Multiple view angles per model",
        "Modeled in Google SketchUp",
        "Realistic renders with V-Ray",
        "Medical education focus"
      ],
      "tags": ["SketchUp", "V-Ray", "Medical", "3D Modeling"],
      "gallery": [
        { "src": "assets/logos/Medical-Model-01.png", "alt": "Medical 3D model 01" },
        { "src": "assets/logos/Medical-Model-02.png", "alt": "Medical 3D model 02" },
        { "src": "assets/logos/Medical-Model-03.png", "alt": "Medical 3D model 03" },
        { "src": "assets/logos/Medical-Model-04.png", "alt": "Medical 3D model 04" }
      ]
    },
    {
      "id": "3d-1bhk-flat",
      "title": "1BHK Flat 3D Model",
      "filter": "3D & misc",
      "category": "Architectural 3D model",
      "badge": "🏠 Interior Design",
      "image": "assets/3d/1bhk-flat-1.jpg",
      "alt": "3D render of a 1BHK flat interior from above",
      "link": "#",
      "linkText": "View model",
      "description": "A realistic 3D model of a 1BHK (one-bedroom hall-kitchen) flat interior, modeled in Google SketchUp and rendered with V-Ray, showcasing interior design layouts and spatial planning.",
      "features": [
        "Complete interior layout",
        "Realistic lighting setup",
        "Furniture placement planning",
        "Modeled in Google SketchUp",
        "Rendered with V-Ray",
        "Architectural visualization"
      ],
      "tags": ["SketchUp", "V-Ray", "Architecture", "Interior", "3D Modeling"],
      "gallery": [
        { "src": "assets/3d/1bhk-flat-1.jpg", "alt": "1BHK flat 3D render — top-down view" },
        { "src": "assets/3d/1bhk-flat-2.jpg", "alt": "1BHK flat 3D render — angled view" },
        { "src": "assets/3d/1bhk-flat-3.jpg", "alt": "1BHK flat 3D render — bedroom side view" }
      ]
    },

  ]
};
