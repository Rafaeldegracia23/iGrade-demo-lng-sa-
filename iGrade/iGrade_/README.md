# iGrade — Deployable Defense Baseline

This repository is a **separate deployment baseline** prepared from the supplied `iGrade_Portal_Defense_Final.html`. The original source file is not modified. Keep this baseline separate from the later revised implementation.

## What this release is

- A single-page, browser-based iGrade demonstration portal.
- Includes teacher, academic-head, and administrator demo views; student and class records; gradebook; performance analytics; risk monitoring; reports/CSV export; user management; and audit trail.
- Uses illustrative/sample records and browser `localStorage` for demo persistence.
- Intended for the CCC 181 frontend deployment, Docker, and CI/CD demonstration requirements.

## Important scope and security notice

This is a **frontend demonstration build, not a production school information system**. The supplied portal itself identifies its sign-in as demo-only and states that records are sample data stored locally in the browser. It does not connect to a production API, MySQL database, or trained machine-learning prediction service. The demo sign-in accepts a listed demo email and any non-empty password; it does not authenticate a real identity. The browser-side role checks and local storage are for demonstration only and are not security controls.

Do not describe this release as production authentication, a live database deployment, or validated machine-learning prediction. Academic risk values are demonstration indicators. Use only approved, non-sensitive sample data during the defense.

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static web server.

## Run with Docker

Requirements: Docker Desktop installed and running.

```bash
docker build -t igrade-defense:1.0 .
docker run --name igrade-defense -p 8080:80 -d igrade-defense:1.0
```

Open **http://localhost:8080**.

Useful commands:

```bash
docker ps
docker logs -f igrade-defense
docker stop igrade-defense
docker start igrade-defense
docker rm -f igrade-defense
```

## Deploy to Vercel

1. Create a GitHub repository for this baseline and upload all files in this folder (including `.github/workflows/ci.yml`).
2. Push the repository to the `main` branch.
3. In Vercel, create a new project and import that GitHub repository.
4. Select **Other** as the framework preset. Leave the build command and output directory empty; this is a static HTML deployment.
5. Deploy, then open the production URL in an Incognito/private window and test the login and major pages.
6. Confirm the GitHub Actions workflow reports a green run.

The `vercel.json` rewrite keeps the single-page entry point available on refresh. No environment variables are required for this static demo.

## Demo accounts

Use one of the demo email addresses already configured in the portal. The demo sign-in accepts any non-empty password and does not authenticate a real identity. Available accounts include `teacher1@msun.ids`, `teacher2@msun.ids`, `teacher3@msun.ids`, `head1@msun.ids`, and `admin1@msun.ids`.

## Defense checklist

- [ ] Confirm the GitHub repository contains the full baseline and all group members' required contributions.
- [ ] Confirm at least one green GitHub Actions run.
- [ ] Build and run the Docker image; keep Docker Desktop running for the defense.
- [ ] Open the live Vercel URL in an Incognito/private window.
- [ ] Test each demo role and the main navigation, gradebook, analytics, risk, and CSV export.
- [ ] Clearly explain that data are illustrative and stored locally in the browser.
- [ ] Keep the revised project in a separate branch or repository; do not overwrite this submission baseline.

## Baseline version

`1.0-defense-baseline` — packaged from the current supplied portal for submission preparation. This package does not claim that external hosting has already been completed; deployment must be performed using the steps above and the resulting URL must be verified by the project team.
