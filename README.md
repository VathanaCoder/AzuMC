# AzuMC

A clean, mobile-friendly catalog for discovering Minecraft Bedrock mods and add-ons.

**Created and maintained by VATHANA.**

## Project structure

```text
AzuMC/
├── index.html                 # Website entry point (keep in repository root)
├── README.md                  # Project documentation
├── LICENSE
├── .github/
│   └── workflows/
│       └── static.yml         # GitHub Pages deployment
├── assets/
│   ├── css/
│   │   └── site.css          # All website styles
│   ├── js/
│   │   └── site.js          # Search, filters, sorting, routing and UI
│   ├── Azu_essential.png
│   ├── favicon.svg
│   └── logo-lockup.png
└── data/
    └── catalog.js                # Catalog entries (edit this to add or update mods)
```

### Why is `index.html` still at the top?

GitHub Pages serves the site from the repository root. Keeping `index.html` here makes the website open correctly without an extra redirect or a special build step. The CSS and JavaScript are grouped into folders to keep the root clean.

## Features

- Home page with featured, recommended and latest content.
- Search by name, creator, category, version and keywords.
- Category filters and sorting (Newest, Oldest and Name A–Z).
- Favorites saved locally in the browser.
- Mod detail pages, preview images and download links.
- Dark and light themes.
- Responsive mobile layout.
- Plain HTML, CSS and JavaScript — no build tools or dependencies.

## Add or update a catalog item

Edit `data/catalog.js`. Add an entry to `window.AZUMC_MODS` and provide its details, image paths and download information. Use a real download URL and the matching file extension.

## Run locally

Open `index.html` in a browser or use a simple static server. The project also works in SPCK Editor preview.

## Deploy

The GitHub Actions workflow in `.github/workflows/static.yml` deploys the repository to GitHub Pages whenever changes are pushed to `main`.

## Credits and disclaimer

AzuMC is created and maintained by **VATHANA**.

Minecraft is a trademark of its respective owner. AzuMC is an independent community project and is not affiliated with or endorsed by Mojang or Microsoft.

© 2026 VATHANA. All rights reserved.
