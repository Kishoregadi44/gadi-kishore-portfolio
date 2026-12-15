# Gadi Kishore - Aspiring AI Engineer

Personal portfolio for Gadi Kishore, an aspiring AI Engineer focused on Python, AI agents, intelligent automation, machine learning, computer vision, predictive analytics, and data-driven applications.

The site presents four featured projects, technical skills, certifications, Formula 1 and sketching interests, and contact links while preserving an animated editorial portfolio experience.

## Featured projects

1. **Personal AI Agent** - Intelligent job application automation with guarded workflows, evidence-linked summaries, structured validation, Telegram approvals, and deterministic matching.
2. **Retinal AI** - MobileNetV2-based retinal risk classification with Flask/Firebase inference and explicitly scoped reconstructed-validation metrics.
3. **GridPulse** - Formula 1 race intelligence platform combining historical data, statistical forecasting, ETL, telemetry comparisons, replay, radio, pit-stop analytics, and circuit visualization.
4. **MediTwin** - Interactive 3D ambulance digital twin for synthetic emergency-monitoring and workflow simulation.

## Portfolio features

- Responsive React portfolio with light/dark theme support.
- Animated preloader, interactive globe, motion transitions, and expandable project details.
- Keyboard-accessible project expansion with feature, metric, contribution, and limitation panels.
- Technical skills grouped into Languages, Frameworks & Runtime, Core Concepts, and Tools & Platforms.
- Five listed certifications.
- Guarded one-page resume download that activates only when `public/resume/Gadi_Kishore_Resume.pdf` is present and served as a PDF.
- Contact form with the repository's configured EmailJS integration when EmailJS environment variables are supplied.

## Technology stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- Motion and Lucide React
- Cobe globe visualization
- EmailJS browser client for the optional configured contact workflow

## Local development

### Prerequisites

- Node.js
- npm

### Install and run

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000/`.

### Validation and production build

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Environment

Copy `.env.example` to a local environment file only when configuring optional integrations. Never commit `.env`, `.env.local`, API keys, EmailJS credentials, or other private values. The current template documents the AI Studio and EmailJS variable names without secret values.

## Deployment

The repository contains existing AI Studio/Cloud Run references in its local configuration and README history, but no deployment manifest or CI workflow is committed. Confirm the hosting target before publishing a build. For a static host, deploy the output of `npm run build` from `dist/` after running the validation commands.

## Links

- Portfolio: https://gadi-kishore-portfolio.ai.studio/
- GitHub: https://github.com/Kishoregadi44
- LinkedIn: https://www.linkedin.com/in/kishore-gadi-688a74384/

