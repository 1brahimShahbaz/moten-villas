# CLAUDE.md — Moten Villas (repo root)

This repository holds two apps side by side:

- `frontend/` — the public Next.js website. **All project rules, the design system and the motion notes are in `frontend/CLAUDE.md` (imported below). Run every npm command from `frontend/`.**
- `backend/` — planned: Node + TypeScript API on PostgreSQL plus an admin panel, so text, images and videos can be edited without code. Not started yet; the frontend still reads its content from `frontend/src/lib/content.ts`, `images.ts` and `videos.ts`. Plan: seed the database from those files, then swap them for a `lib/cms.ts` data layer with the same types, with on-demand revalidation when content is published.

Deployment: Vercel's Root Directory must be `frontend`.

@frontend/CLAUDE.md
