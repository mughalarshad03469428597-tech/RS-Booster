# PakSquad

![PakSquad](assets/icon/paksquad-icon.png)

**PakSquad** is a full-stack gaming services marketplace focused on safe, fast, and reliable Old School RuneScape services. It provides hand-leveled accounts, gold delivery, PvM and raid boosting, quest completion, skill training, pricing calculators, customer reviews, Discord authentication, wallet management, chat, and an owner control panel.

Live website:

- https://mughalarshad03469428597-tech.github.io/paksquad
- Repository: https://github.com/mughalarshad03469428597-tech/paksquad

> PakSquad is an independent third-party platform and is not affiliated with, endorsed by, or sponsored by any game developer or publisher.

---

## Table of Contents

- [Overview](#overview)
- [Website Features](#website-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Important Files](#important-files)
- [Backend API](#backend-api)
- [Data Storage](#data-storage)
- [Local Setup](#local-setup)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Deployment](#deployment)
- [GitHub Pages and API Note](#github-pages-and-api-note)
- [Security](#security)
- [Customization](#customization)
- [Available Scripts](#available-scripts)
- [License](#license)

---

## Overview

PakSquad is designed as a polished gaming marketplace and service-management platform. The frontend is mostly static HTML, CSS, and JavaScript, while an Express/TypeScript server supplies authentication, marketplace data, wallets, reviews, Discord support, member management, and live hiscore information.

The website includes a responsive design, cart and checkout flow, guest login, Discord login support, order tracking, customer reviews, service calculators, and a private owner dashboard.

## Website Features

### Customer Features

- Browse hand-leveled premium accounts
- Buy and sell OSRS gold
- Explore boosting and PvM services
- Purchase quest completion packages
- View skills and wilderness raid options
- Use OSRS experience calculators
- Add products or services to a shopping cart
- Continue as guest or authenticate through Discord
- Place checkout orders with delivery details
- Apply promotion codes such as `SQUAD35`
- Submit and view customer reviews
- Read Terms, Privacy, and Refund policies
- Access 24/7 Discord support

### Owner Features

- Protected owner login
- Owner control panel
- Update website settings
- Manage users and member activity
- Monitor orders and wallet activity
- Update listings and marketplace content
- Manage customer chats and reviews
- Configure Discord-related integrations

### Discord Integrations

- Discord OAuth2 login
- Discord member count display
- Automatic Discord ticket creation after checkout
- Customer-to-staff chat support
- Discord-based user identity and permissions

## Technology Stack

| Area | Technology |
|---|---|
| Frontend structure | HTML5 |
| Styling | CSS3 |
| Client-side logic | JavaScript |
| Backend | Node.js, Express |
| Backend language | TypeScript, TSX |
| Package manager | npm / Bun |
| Build tool | esbuild |
| Authentication | Discord OAuth2, JWT |
| Environment loading | dotenv |
| Static hosting | GitHub Pages / any static server |
| API server | Express on Node.js |
| Data storage | JSON files |

The repository language composition is approximately:

- JavaScript: 55.4%
- HTML: 21.9%
- CSS: 12.8%
- TypeScript: 9.9%

## Project Structure

```text
paksquad/
├── app/
│   └── applet/                 # Additional app-related source files
├── assets/
│   ├── icon/                   # Favicon, logo, and general icons
│   ├── services_icon/          # Icons for marketplace services
│   └── skills/                 # OSRS skill icons
├── css/
│   └── style.css               # Main responsive website stylesheet
├── data/
│   ├── activity.json           # Member and order activity
│   ├── chats.json              # Chat messages
│   ├── listings.json           # Marketplace listings
│   ├── orders.json             # Submitted orders
│   ├── owner-settings.json     # Owner-managed settings
│   ├── reviews.json            # Customer reviews
│   ├── users.json              # Registered or guest users
│   └── wallets.json            # Wallet balances and transactions
├── js/
│   ├── main.js                 # Main frontend logic and checkout behavior
│   ├── calculator.js           # Calculator functionality
│   ├── osrs-xp.js              # OSRS XP calculation logic
│   ├── owner-panel.js          # Owner dashboard behavior
│   ├── owner-settings.js       # Dynamic owner settings
│   ├── quests-data.js          # Quest catalog data
│   ├── reviews.js              # Review handling
│   └─�� skills-data.js          # Skill catalog data
├── pages/
│   ├── accounts.html           # Premium account marketplace
│   ├── calculator.html         # OSRS calculator page
│   ├── gold.html               # Gold buying/selling page
│   ├── login.html              # Authentication page
│   ├── owner.html              # Owner control panel
│   ├── privacy.html            # Privacy policy
│   ├── quests.html             # Quest completion catalog
│   ├── refunds.html            # Refund policy
│   ├── reviews.html            # Customer reviews page
│   ├── services.html           # Boosting and PvM services
│   ├── skills.html             # Skills and training services
│   └── terms.html              # Terms of service
├── server/
│   ├── chat.ts                 # Chat API
│   ├── discord-auth.ts         # Discord OAuth2 and JWT authentication
│   ├── discord-members.ts      # Discord member count API
│   ├── discord-tickets.ts      # Automatic Discord ticket API
│   ├── hiscore.ts              # OSRS hiscore proxy
│   ├── listings.ts             # Listing and marketplace API
│   ├── owner-members.ts        # Members and orders API
│   ├── owner-settings.ts       # Owner settings API
│   ├── reviews.ts              # Review API
│   ├── users.ts                # User API
│   └── wallet.ts               # Wallet and transaction API
├── .env.example                # Safe environment-variable template
├── .gitignore                  # Files excluded from Git
├── bun.lock                    # Bun dependency lockfile
├── FirecapesOptions.jsx        # Fire cape service UI component
├── ViewOptions.jsx             # Service option UI component
├── index.html                  # Main website entry point
├── package.json                # npm scripts and dependencies
├── package-lock.json           # npm dependency lockfile
├── server.ts                   # Express server entry point
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite configuration
```

## Important Files

- `index.html` — Homepage, navigation, cart drawer, authentication modal, checkout modal, FAQ, and footer.
- `css/style.css` — Main visual design and responsive layout.
- `js/main.js` — Shared shopping, authentication, cart, checkout, and interface behavior.
- `js/owner-panel.js` — Owner dashboard interactions.
- `js/owner-settings.js` — Loads owner-configurable frontend settings.
- `server.ts` — Registers all backend routes and serves the static website.
- `server/discord-auth.ts` — Discord OAuth2 and JWT authentication.
- `server/discord-tickets.ts` — Creates and manages Discord support tickets.
- `server/wallet.ts` — Wallet balances and transactions.
- `server/listings.ts` — Marketplace listing APIs.
- `data/*.json` — Runtime and demonstration data used by the application.
- `package.json` — Project dependencies and start/build commands.
- `.env.example` — Environment configuration template.

## Backend API

The Express server exposes APIs under `/api`, including:

| Area | Purpose |
|---|---|
| `/api/auth/*` | Discord OAuth2 login and authentication |
| `/api/*hiscore*` | OSRS hiscore lookups |
| `/api/*listings*` | Marketplace listings |
| `/api/*owner-settings*` | Server-side owner settings |
| `/api/*owner*` | Member and order management |
| `/api/*discord-members*` | Live Discord member information |
| `/api/*discord-tickets*` | Discord ticket creation |
| `/api/*wallet*` | Wallet and transaction operations |
| `/api/*chat*` | Customer and staff chat |
| `/api/*reviews*` | Public reviews and review submission |

The server uses JSON request bodies with a maximum size of 25 MB, allowing it to support large payloads such as image data.

## Data Storage

This version stores application data in JSON files inside `data/`:

- `users.json`
- `listings.json`
- `orders.json`
- `activity.json`
- `wallets.json`
- `chats.json`
- `reviews.json`
- `owner-settings.json`

For production use, JSON storage should be replaced with a transactional database such as PostgreSQL, MySQL, MongoDB, or Supabase.

> Do not store real passwords, private JWT secrets, Discord secrets, customer identities, or financial information in public JSON files.

## Local Setup

### Requirements

- Node.js 18 or newer
- npm or Bun
- A Discord application, if Discord login is needed

### 1. Clone the repository

```bash
git clone https://github.com/mughalarshad03469428597-tech/paksquad.git
cd paksquad
```

### 2. Install dependencies

Using npm:

```bash
npm install
```

Using Bun:

```bash
bun install
```

### 3. Create environment file

```bash
cp .env.example .env
```

Edit `.env` and replace every example or placeholder value with real local values.

## Environment Variables

Configure these values in `.env`:

| Variable | Purpose |
|---|---|
| `DISCORD_CLIENT_ID` | Discord application client ID |
| `DISCORD_CLIENT_SECRET` | Discord application client secret |
| `DISCORD_REDIRECT_URI` | Discord OAuth2 callback URL |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `JWT_EXPIRES` | Login token duration, for example `7d` |
| `OWNER_USER` | Owner control-panel username |
| `OWNER_PASS` | Owner control-panel password |
| `APP_URL` | Public URL of the deployed website |
| `PORT` | Optional server port; defaults to `3000` |

Generate a JWT secret locally:

```bash
openssl rand -hex 32
```

Never commit `.env`, real Discord secrets, owner passwords, or JWT secrets to GitHub.

## Running the Project

Start the full Express application in development mode:

```bash
npm run dev
```

The server runs on:

```text
http://localhost:3000
```

You can also open the static frontend directly, but Discord OAuth2 and server APIs require the Node.js server to be running.

## Build and Production

Create the bundled production server:

```bash
npm run build
```

Start the production bundle:

```bash
npm start
```

The build creates:

```text
dist/server.mjs
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Run the development server with TSX |
| `npm run build` | Bundle `server.ts` into `dist/server.mjs` |
| `npm start` | Start the bundled production server |

## Deployment

### GitHub Pages

GitHub Pages can host the static frontend. Repository Settings → Pages → Deploy from Branch:

- Branch: `main`
- Folder: `/` (root)

Public website URL:

```text
https://mughalarshad03469428597-tech.github.io/paksquad
```

### Node.js Server

Deploy `server.ts` or `dist/server.mjs` on a Node.js hosting provider such as Render, Railway, DigitalOcean, or a VPS.

Recommended production setup:

1. Set all environment variables on the server.
2. Use HTTPS.
3. Set `APP_URL` to the public website URL.
4. Configure the Discord callback in the Discord Developer Portal.
5. Use a persistent database instead of JSON files.
6. Restrict file permissions and owner credentials.

## GitHub Pages and API Note

GitHub Pages can only serve static files. It cannot run `server.ts`, Discord OAuth callbacks, or `/api/*` Express routes.

Therefore:

- Static pages and assets can be hosted on GitHub Pages.
- Authentication and API features must use a running Node.js server.
- A reverse proxy or separate API domain may be required in production.

Example callback format:

```text
https://mughalarshad03469428597-tech.github.io/paksquad/api/auth/discord/callback
```

A GitHub Pages callback alone will not execute server-side code unless it is proxied to the Express server.

## Security

Before accepting real users or payments:

- Replace every placeholder credential.
- Use a strong random `JWT_SECRET`.
- Store passwords using secure hashing.
- Move all data to a server-side database.
- Never expose Discord or payment secrets in frontend JavaScript.
- Add server-side validation and rate limiting.
- Restrict owner routes and administrative actions.
- Use secure session and cookie settings.
- Add CSRF protection where cookies are used.
- Add authorization checks to every API route.
- Regularly back up database and wallet records.
- Perform payment verification through a trusted provider.
- Use HTTPS for every public endpoint.
- Review and update the legal, privacy, and refund pages before launch.

## Customization

### Website Name and Branding

Update the name and logo in:

- `index.html`
- `metadata.json`
- `assets/icon/`
- `package.json`

### Main Design

Update shared styles in:

```text
css/style.css
```

### Listings and Catalogs

Update marketplace content in:

- `data/listings.json`
- `js/quests-data.js`
- `js/skills-data.js`
- `raids-wilderness-data.json`
- `firecapes-data.json`

### API Behavior

Backend route behavior is divided across files inside `server/` and registered in `server.ts`.

### Environment and Deployment

Use `.env.example` as the configuration template, then set real values in `.env` or the hosting provider's environment settings.

## License

No license file is currently included in this repository. Add a `LICENSE` file if you want to define how others may use, modify, or distribute the project.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make focused changes.
4. Test the frontend and API locally.
5. Open a pull request with a clear description.

---

## Contact

For project updates, support, or business questions, use the PakSquad website or Discord community.
