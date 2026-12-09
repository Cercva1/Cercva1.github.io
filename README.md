# Giorgi (George) Tsertsvadze · Portfolio

My personal site: **https://cercva1.github.io**

Software Engineering student at Vilnius University, working toward data and database engineering. This site shows my experience, projects and skills.

## Features

- Animated data pipeline in the hero (sources → ingest → transform → store → serve)
- **Query me**: a small SQL console. Pick a saved query and it runs against a tiny in-memory "database" about me (experience, projects, skills, certificates)
- Project grid with filters (Data & SQL, Client work, Software)
- Light and dark theme, remembers your choice
- Contact form through EmailJS with an auto-reply
- Responsive, respects `prefers-reduced-motion`

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · EmailJS · GitHub Pages

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run deploy   # build and publish to GitHub Pages (gh-pages branch)
```

All content lives in `src/data.ts`, so updating a job, project or certificate is a one-file change.
