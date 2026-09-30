# Compositor IA

## Overview
A React + Vite single-page app that composes original song lyrics in the style of
famous Spanish composers, using the Anthropic Claude API.

## Stack
- Vite 5 + React 18 (JSX)
- Tailwind CSS 3 (PostCSS)
- lucide-react for icons
- Anthropic Claude API (called directly from the browser)

## Running in Base44
```
docker compose -f docker-compose.base44.yml up -d --build
```
The app installs dependencies on container startup (`npm install`) then runs
`vite dev` on port 3000 with live reload.

## Secrets
- `VITE_ANTHROPIC_API_KEY` — Anthropic API key. Without it the UI renders but the
  "Analizar Estilo" and "Componer Canción" buttons will fail. Provided via the
  platform-managed env file at `/run/base44/app.env`.

## Notes
- The original repo was a single `index.html` containing a JSX component. It was
  restructured into a standard Vite project (`src/App.jsx`, `src/main.jsx`, etc.).
- The Anthropic API is called directly from the browser using the
  `anthropic-dangerous-direct-browser-access` header for CORS.
