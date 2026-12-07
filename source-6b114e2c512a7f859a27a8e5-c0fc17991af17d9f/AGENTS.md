# Akshaya — UI/UX design portfolio

A personal portfolio site for a digital designer (role set in `site.role`), built on TanStack Start (React 19) with
Content Collections Markdown, Tailwind CSS v4 and Netlify Forms. There is no database,
authentication or server API — everything is static content rendered by the framework.
The content was taken from the designer's PDF portfolio; projects link out to Behance.

## Key files

- `src/lib/site.ts`: identity, contact links, skills, tools, `pageMeta()` and `cdn()` (Netlify Image CDN URL helper — use it for every `/public` image).
- `src/lib/projects.ts`: projects sorted by frontmatter `order`, category list, slug lookup.
- `content/projects/*.md`: one file per project. Frontmatter: title, subtitle, category, order, accent (hex), tools, tags, description, image, optional cover (card image if different from detail image), imageAlt, optional liveUrl (Behance, or Google Drive for motion work), optional linkLabel (button text; defaults to “Full case study on Behance”). Slug = filename unless `slug` is set.
- `content/jobs/`, `content/education/`: CV entries (quoted YYYY-MM-DD dates, sorted by `chronologicalEntries`).
- `content-collections.ts` / `src/lib/content.ts`: Zod schemas and sanitised Markdown rendering. The blog collection was removed; `blogSchema` remains only because existing tests use it.
- `src/routes/`: `index.tsx` (home), `projects/index.tsx` (Work with category filter), `projects/$slug.tsx` (detail, `notFound()` for unknown slugs), `about.tsx` (bio, interests, CV), `contact.tsx`.
- `src/components/`: `SiteHeader` (sticky, mobile menu), `SiteFooter`, `ProjectCard`, `ContactForm`, `NotFoundPage`.
- `src/styles.css`: brand tokens (`ink`, `charcoal`, `paper`, `violet`, `coral`, `tangerine`), `--brand-gradient`, `.text-gradient`, `.bg-gradient-brand`, `.grain`, and animations (all disabled under `prefers-reduced-motion`).
- `public/img/`: mockups exported from the PDF; `cover-wave.png` is the transparent hero wave.

## Conventions

- Visual language follows the PDF: Poppins, charcoal (#3d3d3d) sections, white/paper backgrounds, violet → coral → orange gradient accents, large rounded cards.
- Section eyebrow pattern: small uppercase tracking label in `text-violet`, then a large semibold heading.
- Contact form field names and `form-name` must stay in sync with `public/contact.html` (static Netlify Forms registration). Form detection is enabled for the site.
- Don't hand-edit `.content-collections/` or `src/routeTree.gen.ts`; they are generated.
- Work experience follows the owner's updated CV (Dec 2026): Busoftech, Vanta OS, Flexbox Digital (Jun 2025 – Jul 2026, confirmed by the owner) and the Monash WIL internship. Job entries use a `summary` line plus Markdown bullets.
- TypeScript stays on v6 (the Netlify adapter needs compiler APIs missing from v7).
