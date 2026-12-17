# Portfolio

Johann Tschetter's portfolio site: [https://jtschet1.github.io/resume](https://jtschet1.github.io/resume)

Built with [Astro](https://astro.build) as a fully static site. No client-side framework; the only JavaScript is the theme toggle, the "copy email" button and the cursor glow.

## Run it locally

Needs Node 26 (`nvm use` picks it up from `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:4321/resume/
npm run build    # writes the static site to dist/
```

## Adding and editing content

Almost everything lives in `src/content/`. Edit a file, and the pages update.

| What | Where | Notes |
|---|---|---|
| A job | `src/content/experience/<name>.md` | Front matter holds role, company, dates, tags and `highlights` (icon tiles for the Experience page: `{ icon, label }`); the body is the bullet list, shown on the job's own page at `/experience/<name>/`. Leave out `end` for a current role. |
| A project | `src/content/projects/<name>.md` | Gets its own page at `/projects/<name>/`. The body is the write-up. Put the cover image in `src/assets/projects/`. Set `featured: true` to show it on the home page. |
| A certification | `src/content/certifications.yaml` | Sorted newest first by `issued`. `courses` is optional; `icon` picks the symbol in the badge's center. |
| Education | `src/content/education.yaml` | |
| Name, links, skills, tagline | `src/lib/site.ts` | |
| The résumé PDF | `public/JohannTschetterResume.pdf` | Replace the file and keep the name. |

The schema for each collection is in `src/content.config.ts`; the build fails with a clear message if a field is missing or misspelled.

**Adding a new page** (a blog, say): add a file to `src/pages/`, wrap it in the `Base` layout, and add it to `nav` in `src/lib/site.ts`.

A quirk of Astro worth knowing: a line break right next to a tag is dropped, so `text\n<a>link</a>` renders as `textlink`. Keep inline links on the same line as the words around them.

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `master`. In the repo's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

To use a custom domain later, set `site` in `astro.config.mjs` to the domain, delete the `base` line, and add the domain in Settings → Pages.
