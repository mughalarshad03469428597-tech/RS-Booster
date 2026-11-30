# RS Booster — RuneScape Booster

RS Booster (RuneScape Booster) is a RuneScape services marketplace with a static HTML/CSS/JavaScript storefront and a Node.js/Express API written in TypeScript. The project includes service listings, account and gold pages, calculators, reviews, Discord authentication and integrations, and an owner dashboard.

> RS Booster is an independent third-party platform and is not affiliated with, endorsed by, or sponsored by Jagex or any other game developer or publisher.

## Project layout

```text
.
├── app/                    # Additional application source
├── assets/
│   ├── icon/               # Site icons and favicon
│   ├── services_icon/      # Marketplace service icons, grouped by category
│   └── skills/             # Skill icons
├── css/                    # Site stylesheets
├── data/                   # JSON data used by the API and demo application
├── js/                     # Browser-side JavaScript
├── pages/                  # Static storefront and policy pages
├── server/                 # Express API route modules
├── .env.example            # Environment variable template (no real secrets)
├── index.html              # Storefront entry page
├── package.json            # npm scripts and dependencies
├── package-lock.json       # npm dependency lockfile
├── server.ts               # Express application entry point
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

Top-level JSON catalogs and JSX components remain at their current paths for compatibility. The existing route, page, and asset paths are intentionally kept stable.

## Requirements

- Node.js 18 or newer
- npm
- A Discord application and configured OAuth callback if Discord login is needed

## Setup

```bash
git clone https://github.com/mughalarshad03469428597-tech/RS-Booster.git
cd RS-Booster
npm ci
```

Copy `.env.example` to `.env`, then set the values appropriate for your local or production environment. Never commit `.env` or real credentials.

```bash
# PowerShell
Copy-Item .env.example .env

# macOS / Linux
cp .env.example .env
```

## Run and build

```bash
npm run dev      # Run the Express server with tsx
npm run build    # Bundle the production server to dist/server.mjs
npm start        # Start the production bundle after building
```

The development server defaults to `http://localhost:3000`. Set `PORT` to override the port. `npm ci` installs from the committed npm lockfile.

## Environment variables

See [`.env.example`](.env.example) for the complete template. Discord OAuth values, JWT signing configuration, owner credentials, and the public application URL are configured there. Replace all placeholder values before enabling these features in a deployment. Generate a strong JWT secret with `openssl rand -hex 32`.

## Deployment notes

The Express server serves the static site and API routes together. Static-only hosting such as GitHub Pages cannot run the Express API or handle Discord OAuth callbacks; deploy the Node.js server for those features and configure the Discord redirect URL to reach that server.

## Security and production readiness

The repository includes JSON-backed application/demo data. Before handling real customers, orders, or payments, review authentication and authorization, validate and rate-limit API input, use secure password/token handling, protect owner routes, and use a persistent database and a trusted payment provider. Do not store real credentials or sensitive customer/payment data in public JSON files.

Review legal, privacy, refund, and game-platform compliance requirements before launch.
