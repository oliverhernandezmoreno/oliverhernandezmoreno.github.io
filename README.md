# Oliver Hernández — Professional Portfolio

Bilingual (Spanish / English) professional portfolio built with Astro and deployed to GitHub Pages.

## 1. Requirements

- Node.js 20.3+ (Node 22 LTS recommended)
- Git
- A GitHub account

## 2. Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (usually http://localhost:4321).

## 3. Build and preview

```bash
npm run build
npm run preview
```

The static website is generated in `dist/`.

## 4. Publish with GitHub Pages

1. Create a **public** GitHub repository named exactly `oliverhernandezmoreno.github.io` (this must match the GitHub username).
2. Upload/push all files from this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. The workflow in `.github/workflows/deploy.yml` will build and publish the site automatically after a push.
6. Wait for the workflow to finish. The site should be available at `https://oliverhernandezmoreno.github.io`.

If your GitHub username is not `oliverhernandezmoreno`, update `site` in `astro.config.mjs`, the repository name, and the URLs in this README before deployment.

## 5. Personalize before publishing

Review `src/components/Portfolio.astro` and update:

- Professional summary and experience details.
- Project descriptions and repository URLs.
- Email and social profile URLs.
- Any project status wording that should be more specific.

Only link repositories that are public and safe to share. Do not publish credentials, API keys, client data, private source code or confidential architecture details.

## 6. Structure

```text
src/
  components/Portfolio.astro   # Spanish and English portfolio content
  layouts/BaseLayout.astro     # Shared HTML layout and metadata
  pages/index.astro            # Spanish home page
  pages/en/index.astro         # English home page
  styles/global.css            # Responsive premium visual system
public/favicon.svg
.github/workflows/deploy.yml  # Automatic GitHub Pages deployment
```
