# Revanth Kaushik Raskas — Developer Portfolio

A production-quality developer portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Frontend:** React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion, Lucide React
- **Build & Lint:** Vite, ESLint (`typescript-eslint`)

## Project Structure

```text
public/
  favicon.svg                         # Brand monogram favicon
  robots.txt                          # Search engine crawl rules
  sitemap.xml                         # Sitemap definition
  _redirects                          # Cloudflare Pages SPA fallback
  Revanth_Kaushik_Raskas_Resume.pdf   # Downloadable resume PDF
src/
  types/portfolio.ts                  # Strict TypeScript domain models
  data/
    profile.ts                        # Personal info, links, about copy, hero snippets
    skills.ts                         # Categorized stack (core vs supporting)
    experience.ts                     # Internship & research timeline
    projects.ts                       # Featured project specifications & statuses
    credentials.ts                    # Achievements, certifications, education
    github.ts                         # Configured repository showcase
  components/
    layout/                           # Navbar, Footer
    sections/                         # Hero, About, Skills, Experience, Projects, Credentials, GitHubSection, Contact
    ui/                               # CodeWorkspace, MotionSection, Icons
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run type-check and production build:
   ```bash
   npm run build
   ```
4. Run ESLint:
   ```bash
   npm run lint
   ```

## Updating Portfolio Content

All editable content lives under `src/data/`:

- **Profile, Social Links & Contact Form (`src/data/profile.ts`)**:
  - Set `githubUsername`, `githubUrl`, and `linkedinUrl` to activate external GitHub/LinkedIn links across the navbar, hero, GitHub section, contact section, and footer.
  - Set `contactFormEndpoint` (e.g., Formspree or Web3Forms) to enable direct `POST` submissions; when left empty, the form uses a pre-filled `mailto:` workflow with a copy-message fallback.
- **Projects (`src/data/projects.ts`)**:
  - Set `status` to `'Live' | 'Completed' | 'In Progress' | 'Planned'`.
  - Add `githubUrl` and `liveUrl` when ready to display repository and live demo buttons.
- **Certifications (`src/data/credentials.ts`)**:
  - Add `verificationUrl` on the EF SET entry to render the "View Certificate" button.
- **Resume (`public/Revanth_Kaushik_Raskas_Resume.pdf`)**:
  - Replace this file with your latest exported PDF while keeping the filename, or update `resumeUrl` in `src/data/profile.ts`.

## Deployment

### Option 1: Cloudflare Pages

1. Connect the GitHub repository in **Cloudflare Dashboard -> Workers & Pages -> Create application -> Pages**.
2. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (if needed):** `NODE_VERSION = 20` (or `22`)
3. `public/_redirects` is automatically copied into `dist/` to handle client-side fallback routing.

Alternatively, deploy via Wrangler CLI:
```bash
npm run build
npx wrangler pages deploy dist --project-name=revanth-portfolio
```

### Option 2: AWS (S3 + CloudFront or AWS Amplify)

**AWS Amplify:**
1. Connect your repository in the AWS Amplify Console.
2. Set build command `npm run build` and output directory `dist`.

**Amazon S3 + CloudFront:**
1. Build locally: `npm run build`
2. Sync `dist/` to your S3 bucket:
   ```bash
   aws s3 sync dist/ s3://your-portfolio-bucket --delete
   ```
3. Attach a CloudFront distribution with HTTPS (ACM certificate) and default root object `index.html`, then invalidate cache:
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
   ```
