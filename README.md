# One Window Craft — Website + Admin Panel + Backend (MERN)

| Folder | What | Port |
|---|---|---|
| `backend/` | Express + MongoDB (Mongoose) REST API | 5000 |
| `owc-admin-panel-v2/` | Admin panel (React + Vite) | 5173 |
| `owc/` | Public website (React + Vite) | 5174 |

## 1. Backend

```bash
cd backend
cp .env.example .env      # then fill MONGO_URI, JWT_SECRET, ADMIN_* and CLIENT_*
npm install
npm run seed              # fills default content + creates the two logins (safe to re-run)
npm start                 # http://localhost:5000
npm run dev               # same, but restarts automatically when you edit code (nodemon)
```

`npm run seed:reset` wipes the content/lists and re-creates the defaults (logins are kept).

## 2. Admin panel and website

```bash
cd owc-admin-panel-v2 && npm install && npm run dev     # http://localhost:5173
cd owc               && npm install && npm run dev      # http://localhost:5174
```

Both proxy `/api` to the backend in development. For production set `VITE_API_URL`
(see each `.env.example`) to the deployed backend URL, e.g. `https://api.yourdomain.com/api`,
and set `CORS_ORIGINS` in the backend `.env` to the two deployed frontend URLs.

## Two logins, one admin panel

| | Owner (you) | Client |
|---|---|---|
| Blog posts — add / edit / delete | yes | yes |
| Pricing Plans (home page package cards) — add / edit / delete | yes | yes |
| Contact page queries (leads) | view, change status, delete | view, change status, delete |
| Home page, About, How it works | yes | – |
| **Page Headings** (heading/intro text of every page) | yes | – |
| Services, Case Studies / projects, FAQs, Testimonials | yes | – |
| Site settings | yes | – |
| My Account (change own password) | yes | yes |
| **Client Access** (create / disable / reset the client's login) | yes | – |

The panel is the same URL for both; what you see depends on the account you sign in with.
The rules are enforced in the **backend** (`backend/middleware.js`), not just hidden in the menu,
so the client cannot reach owner-only data even by calling the API directly.

Create the client's login either in `backend/.env` (`CLIENT_EMAIL` / `CLIENT_PASSWORD`, then `npm run seed`)
or later from **Admin → Client Access**.

## API summary

Auth: `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/change-password`
Content (owner): `GET|PUT /api/content/:section` — `home`, `about`, `how-it-works`, `settings`, `pages`
Lists: `GET|POST /api/:resource`, `GET|PUT|DELETE /api/:resource/:id` — `services`, `case-studies`, `blog`, `pricing`, `faqs`, `testimonials`, `leads`
Client logins (owner): `GET|POST /api/users`, `PUT|DELETE /api/users/:id`
Public (no login): `GET /api/public/site`, `POST /api/leads` (contact form)
Upload: `POST /api/upload` (images only)
Health: `GET /api/health`

## Backend folder structure

```
backend/
  server.js            app setup + start
  config/              env settings, database connection
  models/              one Mongoose model per file (User, Content, Service, BlogPost, PricingPlan, Lead ...)
  controllers/         the logic for each endpoint
  routes/              URL -> controller (+ who may call it)
  middleware/          login check, role permissions, uploads, error handler
  services/            mailer (optional e-mail alert for new contact queries)
  seed/                default content + `npm run seed`
  utils/               small helpers
```

See **DEPLOYMENT.md** for putting the site live and the security checklist.
