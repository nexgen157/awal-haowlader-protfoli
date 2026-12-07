# Md. Awal Howlader — Official Personal Portfolio

Full-stack personal portfolio website for **Md. Awal Howlader**, Director & Trainer at **NexGen Tech Computer Training Centre, Jashore**, Web Design & Development Expert, Freelancing Trainer (NSDA Level-3), and Digital Marketing Trainer.

---

## Technology Stack

- **Frontend:** HTML5, CSS3, TypeScript, React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lucide React, React Router
- **Backend:** Node.js, Express.js, TypeScript, Helmet, CORS, `express-rate-limit`, Nodemailer

---

## Project Structure

```text
├── index.html                  # Semantic entry document & SEO/OpenGraph metadata
├── package.json                # Unified scripts and dependencies
├── tsconfig.json               # Frontend TypeScript configuration
├── tsconfig.server.json        # Backend TypeScript configuration
├── vite.config.ts              # Vite build, manual chunks & /api dev proxy
├── vercel.json                 # SPA rewrite configuration for Vercel deployment
├── .env.example                # Environment variable template
├── src/
│   ├── assets/                 # Place real portrait & classroom images here
│   ├── components/             # Reusable UI components (Navbar, Reveal, PortraitFrame, etc.)
│   ├── data/                   # Editable portfolio data (portfolioData.ts)
│   ├── hooks/                  # Custom hooks (useActiveSection, useMediaQuery)
│   ├── layouts/                # MainLayout wrapper
│   ├── pages/                  # HomePage & lazy-loaded NotFoundPage (404)
│   ├── sections/               # Sections 01–09 (Hero through Footer)
│   ├── styles/                 # Tailwind v4 theme & custom utilities
│   ├── types/                  # Shared TypeScript interfaces
│   └── utils/                  # Client validation & API helpers
└── server/
    ├── config/                 # Environment & SMTP configuration loader
    ├── controllers/            # Request handlers for /api/contact
    ├── middleware/             # Rate limiters & centralized error handling
    ├── routes/                 # Express routers
    ├── utils/                  # Input sanitization, validation & Nodemailer transport
    └── index.ts                # Express server entry point & optional production SPA host
```

---

## Installation & Local Development

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

Review the variables in `.env` (see [Environment Variables](#environment-variables) below).

### 3. Run Development Servers

Start both the Vite frontend (`http://localhost:5173`) and Express backend (`http://localhost:5000`) concurrently:

```bash
npm run dev
```

Or run them individually:

```bash
npm run dev:client
npm run dev:server
```

---

## Production Build & Startup

### Type-Check Everything

```bash
npm run typecheck
```

### Build Frontend and Backend

```bash
npm run build
```

- Frontend build output: `dist/`
- Backend build output: `dist-server/`

### Start Production Server

```bash
NODE_ENV=production npm start
```

When `NODE_ENV=production` and `dist/` exists, the Express server hosts both `/api/*` endpoints and the compiled SPA frontend.

---

## Environment Variables

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No | `5000` | Port for the Express server |
| `NODE_ENV` | No | `development` | Runtime mode (`development` or `production`) |
| `CLIENT_ORIGIN` | No | `http://localhost:5173` | Comma-separated allowed CORS origins for the frontend |
| `SMTP_HOST` | Optional | `""` | SMTP server hostname (e.g., `smtp.gmail.com`) |
| `SMTP_PORT` | Optional | `587` | SMTP server port (`587` for STARTTLS, `465` for SSL) |
| `SMTP_SECURE` | Optional | `false` | Set `true` when using port `465` |
| `SMTP_USER` | Optional | `""` | SMTP username / sender email |
| `SMTP_PASS` | Optional | `""` | SMTP password or app-specific password |
| `CONTACT_RECIPIENT_EMAIL` | No | `nexgentechbd2025@gmail.com` | Destination inbox for contact inquiries |
| `CONTACT_SENDER_NAME` | No | `Md. Awal Howlader Portfolio` | Display name in outgoing notification emails |
| `VITE_API_BASE_URL` | Optional | `""` | Frontend-only build env var when backend is hosted on a separate domain (e.g. `https://api.example.com`) |

### Email Integration Behavior

- **With SMTP configured (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` set):** Submissions are validated, sanitized, and forwarded via Nodemailer (`201 Created`).
- **Without SMTP configured:** The backend never pretends an email was sent. It validates and sanitizes the request, assigns a reference ID, logs the validated inquiry on the server, and returns `202 Accepted` with `mode: "validated-only"` so the UI transparently informs the visitor.

---

## API Endpoint Documentation

### `GET /api/health`

Health and configuration check.

- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "status": "ok",
    "environment": "development",
    "emailConfigured": false,
    "timestamp": "2026-12-07T08:50:00.000Z"
  }
  ```

### `GET /api/contact/status`

Checks whether the backend contact service is reachable and whether SMTP email delivery is active.

- **Response (`200 OK`):**
  ```json
  {
    "success": true,
    "emailConfigured": false,
    "mode": "validated-only"
  }
  ```

### `POST /api/contact`

Validates, sanitizes, rate-limits (5 requests / 15 min per IP), and processes a contact form submission.

- **Request Body:**
  ```json
  {
    "fullName": "Visitor Name",
    "email": "visitor@example.com",
    "subject": "Web Design Training Inquiry",
    "message": "Hello, I would like to know about upcoming batch timings.",
    "honeypot": "",
    "formLoadedAt": 1733560000000
  }
  ```
- **Responses:**
  - `201 Created` — Validated and delivered via SMTP
  - `202 Accepted` — Validated and recorded on server (`SMTP` not yet configured)
  - `400 Bad Request` — Spam/honeypot check triggered
  - `422 Unprocessable Entity` — Field validation error with field-level `errors` map
  - `429 Too Many Requests` — Rate limit exceeded

---

## Replacing Placeholder Images & Updating Content

All personal data, education milestones, training programs, and image paths live in [`src/data/portfolioData.ts`](src/data/portfolioData.ts):

1. Place portrait or classroom images in `src/assets/` or `public/images/`.
2. Update `heroPortraitSrc`, `aboutPortraitSrc`, or `INSTITUTION_SHOWCASE_SLOTS[i].imageSrc` in `src/data/portfolioData.ts`.
3. Rebuild with `npm run build`.

---

## Deployment Guide

### Option A: Unified Deployment on Render (or any Node.js Host)

1. Connect the repository to Render as a **Web Service**.
2. **Build Command:** `npm install && npm run build`
3. **Start Command:** `npm start`
4. Set environment variables (`NODE_ENV=production`, `CLIENT_ORIGIN=https://your-domain.com`, and optional SMTP credentials).

### Option B: Split Deployment (Vercel / Netlify Frontend + Render Backend)

1. **Backend (Render):**
   - Build Command: `npm install && npm run build:server`
   - Start Command: `npm start`
   - Set `CLIENT_ORIGIN` to your Vercel/Netlify URL.
2. **Frontend (Vercel or Netlify):**
   - Build Command: `npm run build:client`
   - Output Directory: `dist`
   - Set `VITE_API_BASE_URL` to your Render backend URL (e.g., `https://awal-portfolio-api.onrender.com`).
