# Voya — Country Insights & Culture

> Pick a country. Explore its culture, food, landmarks, and everyday life — free, with no account needed to explore.

![Voya Preview](docs/images/preview.png)

## About

Voya started with curiosity about places: their people, traditions, food, and what everyday life looks like there. I wanted a simple way to explore a country that caught my interest and find useful information in one place.

Voya is a free website for getting to know countries through their culture, local dishes, landmarks, holidays and festivals, useful phrases, and estimated costs. Whether you’re curious about somewhere new, learning about your roots, or considering a visit, it gives you a starting point to explore further.

You can also use Voya to gather ideas for a trip, including suggested itineraries. These are starting points, and accuracy isn’t guaranteed. Before making travel decisions, check current local news, official travel advisories, entry requirements, regulations, prices, and opening hours directly with relevant authorities and providers. Conditions can change, and Voya’s information may not reflect the latest updates.

## Features

- 🌍 Search any of 195 countries instantly
- 🗺️ Interactive map with city explorer
- 🍜 Local food guides and must-try dishes
- 💬 Essential travel phrases with pronunciation
- 💰 Estimated costs to help understand local budgets
- 🎉 Country holidays and festivals
- 📅 Suggested day-by-day itineraries to support further research
- 🛡️ General safety information to supplement current official advisories
- 🎒 Smart packing lists by destination

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS + Framer Motion
- Express API on Vercel (country guides and photos)
- Cloudflare Workers + D1 + Workers AI (accounts and trip planner)

## Project structure

| Folder | What's inside |
|---|---|
| `src/` | The website: pages, components, styles |
| `public/` | Static files served as-is (logo, icons) |
| `server/` | Country guide and photo API, plus bundled country content |
| `api/` | Vercel entry points for the server |
| `cloudflare/` | Accounts, sign-in and the trip planner |
| `shared/` | Code used by both the website and Cloudflare |
| `test/` | Automated tests |
| `scripts/` | Optional maintenance tasks |
| `docs/` | Design notes and screenshots |

## Live

[voyatravel.vercel.app](https://voyatravel.vercel.app)

## License

New original Voya code and documentation introduced after commit
[`9a0edf2`](https://github.com/PremPaudel05/voya/commit/9a0edf265c3688c7f0762fc43696f6b3ffaf9368)
are **proprietary and require prior written permission from Prem Paudel to reuse**,
including for noncommercial projects. See [LICENSE](LICENSE) for the scope and exceptions.

Previously released MIT-licensed material remains available under its original
[MIT terms](LICENSES/MIT-legacy.txt). Third-party dependencies, data, and assets
retain their own licenses; calendar-data notices are preserved in
[the credits file](public/credits/date-holidays.txt).

Using the hosted Voya website is still permitted. For permission to reuse new
proprietary contributions, contact [Prem Paudel](mailto:Prempaudel5b@gmail.com).

© 2026 Prem Paudel.
