<p align="center"><img src="public/assets/branding/seal-480.webp" width="154" height="154" alt="Official CHANSO Technology Group seal"></p>

# CHANSO Technology Group

**Build, Play, Sell and Innovate.**

CHANSO is an independent technology and creative enterprise in Nagpur, Maharashtra, India. We build web applications, help businesses develop their digital presence, explore emerging technologies, and develop original games and fiction.

[Official domain](https://chanso.in/) · [GitHub Pages address](https://meanup88.github.io/chanso-official/) · [GitHub repository](https://github.com/meanup88/chanso-official)

## Business divisions

| Division | Focus |
| --- | --- |
| CHANSO Technologies | Websites, custom web applications and software solutions |
| CHANSO Digital | Social media management, digital marketing and brand identity |
| CHANSO AI Labs | Research in AI, machine learning and intelligent automation |
| CHANSO Game Studios | Independent games, prototypes and interactive storytelling |
| CHANSO Publications | Original fiction, digital editions and publishing concepts |

The portfolio includes the DemonKlin concept website, the DARKSIDE Kindle edition, the Wild Pact prototype, Loop//Shift, and practice showcases for web development, digital marketing and applied AI.

## Local development

This static website uses React, TypeScript, Vite, Lucide icons, custom CSS and self-hosted fonts. Use Node.js 22.12 or newer. GitHub Actions uses Node.js 24.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run typecheck
npm run build
npm run check:site
npm run preview
```

## Project structure

| Path | Purpose |
| --- | --- |
| `src/data/` | Public business information, services, research, projects and clients |
| `src/App.tsx` and `src/routes.ts` | Pages and route metadata |
| `src/components.tsx` and `src/styles.css` | Shared interface and visual system |
| `public/assets/` | Brand imagery, original project artwork and approved portfolio images |
| `scripts/` | Static route rendering and build-output checks |
| `.github/workflows/deploy.yml` | GitHub Pages deployment |

## Updating the portfolio

1. Add the project to `src/data/projects.ts`. Use the exact title and category, substantiate its status, and include external links after verification. A project entry automatically receives a case-study route.
2. Place approved project images under `public/assets/projects/` or `public/assets/books/`. Prefer WebP and record the pixel dimensions, specific alt text and a short caption.
3. Add publishable engagements to `src/data/clients.ts`. Choose the verified engagement group, describe the actual deliverables, and include only approved assets and links.
4. Update enterprise details or public contact channels in `src/data/company.ts`.
5. Run the local checks and review the affected pages before pushing.

The enquiry form generates a draft in the visitor’s email application. A visitor can review and send the draft from their email application or copy the prepared text.

## Deployment

In GitHub, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. A push to `main` or a manual run of **Deploy CHANSO to GitHub Pages** builds, validates, publishes and checks the site.

The workflow reads the active site URL from GitHub Pages and passes it as `SITE_URL`. The build uses its path for assets and direct navigation, pre-renders every route, and generates canonical links, social metadata, the sitemap and robots directives.

The official domain is `chanso.in`. Vite copies `public/CNAME` to the published directory. For Actions deployments, configure the custom domain in **Settings → Pages**. Build and redeploy after the setting changes so the site uses root paths. To test the custom-domain build locally, set `SITE_URL=https://chanso.in/` before running build, check and preview.

## Enterprise registration

**CHANSO** is a sole proprietorship classified as a micro enterprise, with Services as its major activity. It was established on 11 November 2026 and registered with Udyam on 19 November 2026 under **UDYAM-MH-20-0383369**. Registration can be checked through the [official Udyam portal](https://udyamregistration.gov.in/).

## Business enquiries

Nagpur, Maharashtra, India · [Email](mailto:meanup88@gmail.com) · [WhatsApp Business](https://wa.me/919145060747) · [LinkedIn](https://www.linkedin.com/company/chanso-technology-group/home/)

© 2026 CHANSO Technology Group. All rights reserved. Brand assets and creative works are proprietary.
