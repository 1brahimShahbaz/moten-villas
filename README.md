# Moten Villas

Website for Moten Villas, a residential construction company in Phase 6, DHA Karachi.

| Folder | What it is | Status |
|---|---|---|
| [`frontend/`](frontend/) | The public website (Next.js 16, React 19, Tailwind v4, GSAP) | Live design |
| `backend/` | API (Node + TypeScript, PostgreSQL) and admin panel for editing text, images and videos | Planned |

## Run the website

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
```

See [`frontend/README.md`](frontend/README.md) and [`frontend/CLAUDE.md`](frontend/CLAUDE.md) for details.

## Deploying

Vercel must use **`frontend`** as the project's Root Directory (Project Settings → Build and Deployment → Root Directory).
