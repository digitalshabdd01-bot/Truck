# Pillars Transport

Original responsive React/Vite trucking website with Home, About, Services, Careers and Contact pages. Uses hash navigation for static hosting, custom CSS and a CSS-based brand graphic.

## Run locally

Use a Node.js version supported by the existing Vite dependency.

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Brand assets\nUse WebP for all new image assets. The supplied original logo and truck photography still need to be added as WebP files.\n\n## Before production

Confirm business name, service details, contact information, recruitment requirements and privacy policy. Forms validate locally and explicitly do not transmit or store information. Connect a secure backend with server-side validation, spam protection and appropriate data retention before enabling submissions. No verified vacancies or company performance claims are published.

## Careers module

Careers uses the hash routes `#/careers`, `#/careers/jobs` and `#/careers/jobs/:slug`. Job openings in `src/data/jobs.js` are sample positions and must be replaced or connected to an admin API before publication. Genuine published openings should receive reviewed job data before adding structured JobPosting metadata.

The Node backend sends contact and job applications through Resend. Copy `.env.example` to `.env`, add `RESEND_API_KEY`, then run:

```sh
npm run build
npm start
```

Resume uploads are validated in the browser and server (PDF, DOC or DOCX, maximum 5 MB) and included with the application email. A production deployment should add authentication and a secure admin/recruitment store for vacancy management, candidate status, resume access and CSV export.
