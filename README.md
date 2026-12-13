# Kuruva Niharika — AI/ML Engineer & Full-Stack AI Developer Portfolio

A production-ready personal engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

[View the live portfolio](https://kuruva-niharika-portfolio.vercel.app)

## Project Structure

```text
├── public/
│   ├── certificates/     # Real uploaded hackathon & course certificates
│   ├── images/           # Candidate portrait & verified application screenshots
│   ├── resume/           # Downloadable PDF resume
│   ├── favicon.svg       # Custom KN monogram favicon
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/       # Reusable UI (Navbar, BrowserMockup, ArchitectureDiagram, Dialogs)
    ├── data/             # Centralized editable portfolio configuration (portfolio.ts)
    ├── hooks/            # IntersectionObserver active-section hook
    ├── pages/            # PortfolioPage layout & modal coordination
    ├── sections/         # All 10 portfolio sections (Hero through Footer)
    └── utils/            # Native <dialog> light-dismiss fallback utility
```

## Updating Content

All candidate information, metrics, experience details, projects, skills, education, certifications, and links are centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update that single file to modify text, add projects, or swap asset paths.

## Local Setup

```bash
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**, then import the repository.
3. Keep the default Vite framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy. After deployment, update the canonical URL in `index.html`, `public/robots.txt`, and `public/sitemap.xml` to match your live Vercel domain.
