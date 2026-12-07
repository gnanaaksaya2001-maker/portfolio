# Akshaya — UI/UX Design Portfolio

The personal portfolio website of Akshaya, a Melbourne-based UI/UX designer. It presents
eight featured projects (mobile apps, websites, an AR concept and a brand identity), an
About page with background, interests and CV, and a contact form.

The content and imagery come from Akshaya's PDF portfolio; every project links to its
full case study on Behance.

## Pages

- **Home** (`/`): hero, selected work, about teaser
- **Work** (`/projects`): every project, filterable by discipline
- **Project detail** (`/projects/<slug>`): mockups, description, tools, Behance link, previous/next
- **About** (`/about`): bio, interests, experience timeline, education, skills, tools and contact details
- **Contact** (`/contact`): Netlify Forms contact form

## Tech

- [TanStack Start](https://tanstack.com/start) + React 19, file-based routing
- Tailwind CSS v4 with the Poppins typeface
- [Content Collections](https://www.content-collections.dev/) for Markdown content
- Netlify Forms for contact submissions
- Netlify Image CDN for resized WebP images

## Editing content

| What | Where |
| --- | --- |
| Name, role, contact links, skills, tools | `src/lib/site.ts` |
| Projects | `content/projects/*.md` (`order` controls position) |
| Work experience | `content/jobs/*.md` |
| Education | `content/education/*.md` |
| Images | `public/img/` |

## Run locally

```bash
pnpm install
pnpm dev            # Vite on http://localhost:3000
# or, with Netlify emulation (forms, image CDN):
netlify dev
```

Tests: `pnpm test`. Type-check (after one dev/build run): `pnpm typecheck`.
