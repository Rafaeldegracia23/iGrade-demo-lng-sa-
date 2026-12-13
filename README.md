# iGrade – Vite + TypeScript + Express Baseline

This is a **separate baseline project** extracted from the supplied `iGrade_Portal_Defense_Final.html`. The original HTML file is not modified.

## Project structure

```text
iGrade_Vite_Express_Baseline/
├── index.html
├── src/
│   ├── main.ts
│   └── style.css
├── public/
│   └── app.js
├── server/
│   └── index.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vercel.json
└── .github/workflows/ci.yml
```

## Technology organization

- **Vite** – frontend development server and production build.
- **TypeScript** – Vite entry point and Express server.
- **CSS** – extracted from the original embedded styles.
- **JavaScript** – existing portal behavior extracted into `public/app.js`.
- **Node.js + Express** – starter API service at `/api` and `/api/health`.

### Important implementation note

The supplied portal is a single-file HTML/CSS/JavaScript application and uses inline event handlers. To preserve its existing behavior, its JavaScript is extracted into `public/app.js` and loaded as a classic script. The project has a TypeScript entry point and TypeScript Express server, but the existing portal logic has **not** been rewritten or type-converted to TypeScript.

The Express API is a starter service. The current portal still uses browser `localStorage` for its demonstration records; it is **not yet connected** to Express, MySQL, Prisma, or a trained prediction model. Do not present it as a production backend or real authentication.

## Requirements

- Node.js 22 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open:

- Frontend: http://localhost:5173
- API health: http://localhost:4000/api/health

Vite proxies `/api` requests to the Express development server.

## Production frontend build

```bash
npm run build
npm run preview
```

## Run with Docker

Docker Desktop must be running.

```bash
docker compose up --build -d
```

Open the portal at http://localhost:8080.

Check services:

```bash
docker compose ps
docker compose logs -f
```

Stop the services:

```bash
docker compose down
```

The Docker setup runs the static Vite build in Nginx and the Express starter API in a separate container. Nginx proxies `/api/` to the API container.

## Vercel deployment

Vercel deploys the **frontend only** using `vercel.json`:

- Build command: `npm run build`
- Output directory: `dist`

The Express API is not deployed by this Vercel configuration. If the frontend is later connected to Express, deploy the API separately and configure a production API URL and CORS policy. Do not assume the local Docker API is available on Vercel.

## CCC 181 defense note

The defense guide describes the assessed deliverable as a frontend-only application aligned with the SRS, with realistic sample data, GitHub Actions CI, Vercel deployment, and Dockerization. Confirm with your instructor before submitting any expanded backend scope. The existing portal's demo login and browser-stored sample records are not secure production authentication or persistent school records.

## Before submission

1. Test all screens and interactions in the browser.
2. Test `npm run build`.
3. Run `docker compose up --build -d` and test the portal at localhost:8080.
4. Push the project to your GitHub repository.
5. Confirm a green GitHub Actions run.
6. Deploy the frontend to Vercel and test the public URL in an Incognito window.
7. Keep real credentials and `.env` files out of Git.
