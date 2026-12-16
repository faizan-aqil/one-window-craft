# One Window Craft — Admin Panel

React + Vite + Tailwind. Talks to the Express/MongoDB backend in `../backend`.

```bash
npm install
npm run dev        # http://localhost:5173  (proxies /api -> http://localhost:5000)
npm run build      # production bundle in dist/
```

Copy `.env.example` to `.env`. For production set `VITE_API_URL` to the deployed backend, e.g. `https://api.yourdomain.com/api`.

Sign in with the owner or client account created by `npm run seed` in the backend
(see the root README for what each role can do).

Uses `HashRouter`, so it can be hosted as plain static files anywhere.
