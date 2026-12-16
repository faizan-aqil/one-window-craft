# One Window Craft — Frontend (React + Vite)

Stack: React 18, React Router DOM 6, Tailwind CSS 3 (+ custom CSS, autoprefixer), GSAP + ScrollTrigger, Odometer, React Icons.

## Run
```bash
npm install
npm run dev
```
Put the client's `logo.webp` inside `/public`.

## Routes
/, /services, /services/:slug, /how-it-works, /about, /case-studies, /case-studies/:slug, /blog, /blog/:slug, /contact

## Content
The site loads everything from the backend (`/api/public/site`): services, blog, pricing, case studies, FAQs,
and the headings of every page (admin -> Page Headings). The files in `src/data/` are only the loading/offline fallback.
The contact form posts to `/api/leads`, which shows up in the admin panel under Contact Queries.

Set `VITE_API_URL` (see `.env.example`) when deploying.
