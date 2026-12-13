# GitHub + Vercel deployment guide

This repository is prepared for GitHub and Vercel. The source can be deployed as a Next.js project. No API keys are required for the current local-first MVP.

## 1. Install dependencies and verify locally

Use Node.js 22 and npm:

```bash
npm install
npm run typecheck
npm run lint
npm run test
npm run build
```

`npm install` creates `package-lock.json`. Keep that file in Git so installs are reproducible.

Run the app:

```bash
npm run dev
```

Then open http://localhost:3000.

## 2. Create the GitHub repository

1. Sign in to GitHub.
2. Create a new repository named `arabiasa` (private is recommended for the first version).
3. Do not initialize the repository with a README, license, or `.gitignore` because these are already included here.
4. In the extracted project folder, run:

```bash
git init
git add .
git commit -m "Initial Arabiasa MVP"
git branch -M main
git remote add origin https://github.com/USERNAME/arabiasa.git
git push -u origin main
```

Replace `USERNAME` with your GitHub username.

## 3. Import the repository into Vercel

1. Open https://vercel.com/new.
2. Connect GitHub if not already connected.
3. Import the `arabiasa` repository.
4. Confirm Framework Preset is **Next.js**.
5. Install Command: `npm install`.
6. Build Command: `npm run build`.
7. Output Directory: leave the default.
8. Environment Variables: none are required for this MVP.
9. Select **Deploy**.

After import, Vercel automatically creates preview deployments for pull requests and production deployments for pushes to the configured production branch (normally `main`).

## 4. Updating the application

```bash
git add .
git commit -m "Describe your change"
git push
```

Vercel will build and deploy the new commit automatically once Git integration is active.

## Notes

- This MVP stores progress in the current browser using LocalStorage. It does not yet provide student accounts, teacher dashboards, or cloud synchronization.
- Review Arabic content with a qualified Arabic teacher before official classroom use.
- The Phaser driving scene is a functional prototype and should receive further gameplay, physics, route, and mobile-device testing before public release.
