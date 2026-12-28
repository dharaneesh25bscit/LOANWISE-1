# LoanWise — Smart Lending & Fake Loan Awareness Platform

A modern, responsive web application featuring a LoanWise landing page, interactive EMI calculator, Fake Loan Awareness Dashboard, interactive quiz, RBI digital lending guidelines, and an Admin Statistics & Management dashboard.

## Pages
- `index.html` — Landing page with Loan Products, interactive EMI Calculator, How It Works, FAQ, and CTA
- `dashboard.html` — Fake Loan Awareness Dashboard (Learning Progress Tracker, Scam Risk Checker, Genuine vs. Fake Comparison, RBI Guidelines, Searchable Learning Library, Awareness Quiz, Printable PDF Notes, and Cybercrime Help Center)
- `admin.html` — Admin Statistics & Management Dashboard (KPIs, Scam Breakdown, Content/Quiz/User Management)
- `register.html`, `login.html`, `logout.html` — Authentication flow backed by IndexedDB + SHA-256 password hashing
- `design-system.html` — Reusable UI tokens, buttons, cards, badges, and alerts (`design-system.css`)

## Deployment
This is a zero-build static web application. Deploy directly to any static host:
- **GitHub Pages:** Push to `main` and enable Pages from the root `/` folder.
- **Netlify / Vercel / Cloudflare Pages:** Connect the repository with no build command and publish directory `.`.
