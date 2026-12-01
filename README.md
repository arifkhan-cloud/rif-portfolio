# rif — Ideas into digital reality

A responsive personal portfolio for Arif Ikbal Khan (rif), built with React, TypeScript, and Vite. It presents services, selected work, skills, a project process, and an enquiry form in an animated, accessible single-page experience.

## Getting started

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Configuration

Update `src/data/siteConfig.ts` to maintain the portfolio content:

- `personalInfo`: name, role, education, tagline, availability, and contact details.
- `services`: the services and capabilities shown on the site.
- `projects`: project descriptions, categories, technologies, features, status, and live URLs.
- `skillGroups`: the visible technology and education tags.
- `processSteps`: the project workflow.
- `socialLinks`: links for configured social profiles.

Social links are blank by default and stay hidden until configured. Add your WhatsApp number to `personalInfo.whatsappNumber` in international format (include the country code; formatting characters are stripped). All project enquiries use WhatsApp: the form validates required fields and opens a prefilled message for the visitor to review and send. No email contact workflow is used. If the number is not configured, the form explains how to enable enquiries.

Only list skills you can genuinely use. Keep project status and descriptions accurate; work-in-progress entries are identified as such.

## Project structure

```text
src/
  App.tsx              Page sections, navigation, project details, and enquiry flow
  data/siteConfig.ts   Editable portfolio content and contact configuration
  main.tsx             React entry point
  styles.css           Design system, responsive layout, and animations
public/
  favicon.svg          RIF brand icon
  robots.txt           Crawler directives
index.html             Page metadata and structured data
```

## Deployment

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. Push to `main` or `master`, or start the workflow manually from the Actions tab. The workflow builds the app and deploys `dist/`; the Vite base path is configured for `https://arifkhan-cloud.github.io/rif-portfolio/`. In repository settings, set Pages → Build and deployment → Source to **GitHub Actions**. The first run appears in Actions after the workflow is pushed. No backend service is required. The Google Fonts stylesheet is loaded from Google Fonts; the page falls back to local sans-serif and monospace fonts if it is unavailable.

## Accessibility and SEO

The site includes semantic page sections, keyboard-accessible navigation and project dialogs, visible focus states, reduced-motion support, descriptive page metadata, Open Graph and Twitter metadata, and Person structured data. Update the structured data in `index.html` if the professional details change.
