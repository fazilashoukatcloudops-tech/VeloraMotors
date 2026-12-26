# web

Next.js 14 (App Router) + TypeScript + Tailwind + React Three Fiber.

## Local (Docker)
docker compose up --build  ->  http://localhost:3000

## Local (manual)
cd apps/web
npm install
npm run dev

## Routes
- /               Home
- /inventory      Cars list
- /cars/[slug]    Car detail + 3D viewer
