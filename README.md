# Naceur El Ayeb — Academic Portfolio

A single-page academic portfolio for **Naceur El Ayeb**, Assistant Professor of Biological Sciences and Head of the Department of Environmental Sciences and Nutrition, ISSAT-Mahdia, University of Monastir.

Live site: https://naceur-el-ayeb-academic-portfolio-4er92l.freebuff.site

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS v4
- Lucide icons
- No animation library: scroll reveals use a small `IntersectionObserver` component (`src/components/ui.tsx`)

## Run locally

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # type-check + production build into dist/
```

## Update the content

All text lives in **`src/data/cv.ts`**. The components only render it.

| What you change | Where |
| --- | --- |
| Name, title, department, contact, ORCID | `profile` |
| Hero figures | `stats` |
| Biography and "at a glance" facts | `about` |
| Degrees | `timeline` |
| Academic positions | `positions` |
| Research areas and keywords | `researchAreas` |
| Publications, patents, manuscripts in progress | `publications` (add an object; `type` is `journal`, `patent` or `forthcoming`) |
| Projects and conventions | `projects` |
| Courses and supervision | `teachingGroups`, `supervision`, `doctoralSupervision`, `masterSupervision`, `entrepreneurship` |
| Research stays and internships | `researchStays` |
| Leadership roles | `leadership` |
| Talks, posters, memberships, awards | `oralCommunications`, `posters`, `memberships`, `awards` |
| Navigation labels | `navLinks` |

Publication search, filters and sorting work automatically on the data.

## Replace the portrait

The hero shows `public/images/photo_naceur.jpeg` (portrait orientation, about 4:5). To use another photograph, replace that file and keep the name, or change the `src` in `src/components/Hero.tsx`.

## Regenerate the CV PDF

The downloadable CV is generated from `cv/cv-print.html`:

```bash
chrome --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="public/cv/naceur-el-ayeb-cv.pdf" cv/cv-print.html
```

Edit `cv/cv-print.html` first, then run the command and rebuild.

## Deploy

The site is hosted on Freebuff Sites (Cloudflare Workers + static assets).

```bash
npm run build
```

Then deploy `dist/` with the manifest `deploy.manifest.json` (entrypoint `worker/index.js` serves the assets and falls back to `index.html`).

## Languages (English / French)

- The **EN / FR** switch sits in the top menu (and in the mobile menu). The choice is saved in the browser and used on the next visit.
- `?lang=fr` or `?lang=en` opens a page directly in that language.
- English content lives in `src/data/cv.ts`, French content in `src/data/fr.ts`. Menu labels and other interface text live in `src/data/ui.ts`.
- Publications, poster titles, thesis titles, research-stay titles and Arabic titles stay in their original language in both versions. The French file re-exports those lists from `cv.ts`, so each item is written once.
- Set the language context in `src/i18n.tsx`.

## Photo gallery

- The gallery sits between the activities and the awards sections.
- Photos are in `public/images/gallery/`. Use short file names, WebP or JPEG, and 4:3 pictures for the best fit.
- Each photo is listed in `gallery` in `src/data/cv.ts` (English) and `src/data/fr.ts` (French). The gallery shows the images without captions; the alt text is generic.
- A click opens the photo large. Arrow keys move between photos, and Escape closes the view.

## Content notes

- Every fact comes from the official CV (`New CV27.docx`). No qualification, publication, project or award was added.
- Personal home address, personal mobile numbers and personal email addresses from the CV are deliberately not published. Only the institutional email, institutional telephone and ORCID are shown.
- No DOI or profile link is invented. Publications without a DOI in the CV are listed with their journal reference only.
- The CV gives the ResearchGate score only. The profile link (`profile.researchGateUrl`) is his public ResearchGate page: https://www.researchgate.net/profile/Naceur-El-Ayeb

## CV coverage

Every record of the CV has a place on the site:

- 22 numbered publications plus 2 manuscripts in press (`publications`, 24 items)
- 18 oral communications and 25 posters (`oralCommunications`, `posters`)
- 2 doctoral co-supervisions, 25 master's dissertations and 6 entrepreneurship supervisions (`doctoralSupervision`, `masterSupervision`, `entrepreneurship`)
- 9 research stays and internships (`researchStays`)
- 5 prizes and distinctions (`awards`)
- 12 leadership roles (`leadership`), 11 projects (`projects`), 8 positions (`positions`), 5 degrees (`timeline`)

The CV also holds long logs — 173 events attended, 77 continuing-education courses, 67 conferences and training courses organised, 60 scientific excursions, 190 examination juries. The site shows their totals in `academicActivities` and `supervision`; the full lists remain in the downloadable CV PDF.
