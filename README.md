# AnaKaz — portfolio site

The home page built from the Figma file *Site-anakazdesign* (page **Ready for publish**, desktop 1440 and mobile 393 frames).
Static site on [Astro](https://astro.build), published with GitHub Pages:
**https://naskaz2003-art.github.io/ana-kaz-design-v1/**

Every change pushed to the `main` branch is published automatically in 1–2 minutes (tab **Actions** shows the progress).

---

## Where to change things

All the content is in a few small data files. You can edit them right on GitHub: open the file → pencil icon → **Commit changes**.

| What | File |
|---|---|
| Links: resume, Telegram, Behance, LinkedIn, email | `src/data/site.json` → `"links"` |
| Texts: name, role, buttons, section labels, About, footer | `src/data/site.json` |
| Project cards: order, client, category, year, title, case link, cover | `src/data/projects.json` |
| Case pages: texts, project facts, photos | `src/data/cases/<case>.json` + photos in `src/assets/cases/<case>/` |
| Hero slideshow: slides, their labels and photos, slide time | `src/data/slides.json` (time: `site.json` → `hero.slideSeconds`) |
| Portrait in “About me” | `src/assets/about/` + `site.json` → `about.photo` |
| Colours, spacing, radii (design tokens from Figma) | `src/styles/tokens.css` |

### Links

In `src/data/site.json`:

```json
"links": {
  "resume": "https://…/Kaznacheevskaia-CV.pdf",
  "telegram": "https://t.me/username",
  "behance": "https://www.behance.net/username",
  "linkedin": "https://www.linkedin.com/in/username",
  "email": "name@example.com"
}
```

- An **empty** value (`""`) means the link has not been added yet: the button or link is shown as in the layout but does nothing. No fake `#` links.
- `resume` is used by four places at once: *Resume* in the header, *Resume* (About), *Download resume* (mobile menu), *Resume / CV* in the footer.
- `email` is just the address; the site makes the `mailto:` link and shows the address in the footer instead of the placeholder.
- To host the resume file on this site, put the PDF into the folder `public/` (for example `public/resume.pdf`) and write just the file name: `"resume": "resume.pdf"`.
- Links to other sites open in a new tab.

### Project cards (`src/data/projects.json`)

```json
{
  "client": "Siderra",
  "category": "Branding",
  "year": "2025",
  "title": "Brand identity and marketplace design for Siderra",
  "url": "",
  "image": "",
  "imageAlt": ""
}
```

- **Order** of cards on the page = order in the file. To move a card, move its whole `{ … }` block (keep the commas between blocks).
- **`url`** — address of the case: a page of this site (`"projects/steadycontrol-gastreet/"`), Behance, a PDF. When it is filled, the whole card becomes a link and gets the hover animation from Figma (cover zooms in, the orange arrow badge appears; on phones the badge is always visible). While it is empty, the card is not clickable and has no badge.
- **`image`** — file name of the cover. Put the photo into `src/assets/projects/` and write its name here, e.g. `"siderra.jpg"`. Covers are square; 1600 × 1600 px is enough. While it is empty, a light grey placeholder with the client name is shown.
- **`imageAlt`** — short description of the picture for screen readers, e.g. `"Siderra packaging on a marketplace page"`.

### Hero slideshow (`src/data/slides.json`)

Each slide has a `label` (the text under the progress line), an `image` and an `imageAlt`.
Photos go into `src/assets/hero/` (landscape, 2880 × 1800 px or larger); write the file name into `image`.
While `image` is empty, the slide is the brand blue from the layout. Slides change every 5 seconds with a 0.8 s cross-fade, can be paused, and do not play by themselves when the visitor has “reduce motion” turned on.

Images are resized and converted automatically when the site is built (several sizes, modern formats), so you can upload large JPG/PNG files.

### Case pages (`src/data/cases/`)

Every file in `src/data/cases/` is one case page. The file name is its address:
`steadycontrol-gastreet.json` → https://naskaz2003-art.github.io/ana-kaz-design-v1/projects/steadycontrol-gastreet/
(linked from the GASTREET card on the home page).

The file has these parts:

- **`title`** — project title (on the hero image and in the browser tab).
- **`breadcrumb`** — the last item of the breadcrumb under the hero (*All projects / Event design*). Without it the title is shown there.
- **`hero`** — the big picture at the top (`image`, `imageAlt`) and `subtitle`, the short description at the bottom right of the picture (`\n` starts a new line).
- **`meta`** — the facts under the hero (*Client / brand*, *Project type*, *Year*): each is a `label` + `value`. You can change, add or remove them.
- **`blocks`** — the page from top to bottom, in this order. Five kinds of blocks:

| `type` | What it is | Fields |
|---|---|---|
| `text` | Heading on the left, text on the right | `heading`; optional `eyebrow` (small grey line above the heading, e.g. *Project details*), `layout` (`"wide"` — text column right next to the heading, as in *Brief and role*; without it the column is narrower and further right, as in *On-site branding*), `lead` (big statement), `context` (grey paragraph), `paragraphs` (body text), `notes` (smaller text, as under the lead in *Results*), `fields` (facts in a row) |
| `image` | One full-width picture | `ratio`, `image`, `imageAlt`, `caption`; optional `slides`, `info` (see below) |
| `gallery` | Pictures in a row (stacked on phones) | `ratio`, optional `columns` (pictures per row, e.g. `2` makes a 2 × 2 grid of 4), `items` — each with `image`, `imageAlt`, `caption`; optional `ratio` and `width` per item, `slides`, `info` |
| `band` | Dark band: pictures with labels above them and a wide strip at the bottom (event logo, arrow graphic, silhouettes) | `ratio`, `items` — each with `label`, `image`, `imageAlt`; `banner` — `ratio`, `image`, `imageAlt`; optional `"spotlight": true` — light follows the mouse over the pictures and lights up their edge (colours: `--spot-fill`, `--spot-edge` in `CaseBand.astro`) |
| `summary` | “Summary” row of facts | `label`, `fields` |

- **Text:** change only the words inside the quotes. In `paragraphs` every item is a paragraph; `\n` inside an item (or in a `heading`) starts a new line.
- **Photos:** put the files into `src/assets/cases/steadycontrol-gastreet/` and write the file name into `image` of the right block. While `image` is empty, a grey placeholder in the same proportions is shown (the hero placeholder is brand blue so that the white title stays readable). Every placeholder already has an `imageAlt` describing the picture planned there: check it when you add the photo.
- **Proportions (`ratio`):** `"16:9"`, `"4:3"`, `"3:2"`, `"1:1"`, `"4:5"` — or the exact size of the frame in the layout, e.g. `"1440:963"`. Photos are cropped to fill the frame.
- **Unequal widths in one row:** give each item of a `gallery` a `width` from the layout and its own `ratio`, e.g. `{ "width": 952, "ratio": "952:634" }` and `{ "width": 464, "ratio": "464:634" }`.
- **Slider** (several pictures in one frame that change by themselves every 2 s): instead of `image`, write `"slides": [ { "image": "…", "imageAlt": "…" }, … ]`. To change the speed, add `"slideSeconds": 4`. A small pause button appears in the corner (on hover with a mouse); with “reduce motion” turned on, the slider does not play by itself.
- **Hints (“i”):** a fact in `fields` can have a `"hint"` — its value gets a dashed underline and an “i”, and the hint text appears on hover (on phones: on tap). A picture can have an `"info"` — an “i” button in its top right corner. Both take a text (`"…"`) or a list (`["Business cards", "T-shirts"]`).
- **Captions:** hidden in the layout; write text into `caption` and it appears under the picture.
- **Order / more pictures:** move, copy or delete whole blocks `{ … }` (keep the commas between them).
- **Previous / Next project** at the bottom are taken automatically from the order of cards in `projects.json`. They become clickable when those cards get a `url`.

**New case:** copy `steadycontrol-gastreet.json` under a new name (Latin letters, words joined with `-`, e.g. `siderra.json`), change the texts, create the folder `src/assets/cases/siderra/` for its photos, and write `"url": "projects/siderra/"` in that card in `projects.json`.

### Russian version (`/ru/`)

The site has two languages: English at the root (https://naskaz2003-art.github.io/ana-kaz-design-v1/) and Russian at **/ru/** (https://naskaz2003-art.github.io/ana-kaz-design-v1/ru/). The **ENG / RU** switch (footer and mobile menu) opens the same page in the other language. Photos, layout and components are shared: change them once, both languages follow.

| Russian texts | File |
|---|---|
| Home page, menu, footer, buttons, hidden labels for screen readers (`ui`) | `src/data/site.ru.json` |
| Project cards (in the same order as `projects.json`) | `src/data/projects.ru.json` |
| Case pages | `src/data/cases/ru/<case>.json` |

- A Russian file holds **only texts**. Anything missing there is taken from the English file: links, photos, ratios, sliders.
- In a case file, blocks go in the same order as in the English file and are matched by position. Keep the number and order of blocks the same; a block with nothing to translate stays as `{}`.
- **Resume on hh.ru:** on the Russian version every “Резюме” (header, mobile menu, About, footer) uses `links.resume` from `site.ru.json`. Paste the address of your hh.ru resume there: `"resume": "https://hh.ru/resume/…"`. While it is empty, the links are shown but not clickable.
- **New case:** add the English file as before, then a Russian file with the same name in `src/data/cases/ru/`. Without it, the Russian page shows the English text.

### Texts

All home page texts are in `src/data/site.json`. Accent parts (orange words) are separate fields: `statementAccent` in the footer. In About: `highlights` are the three blue cards, `experience` is the numbered list.
Keep the quotes and commas as they are; only change the words inside the quotes.

---

## Links still missing (as of the first publication)

These elements are in the layout but Figma has no address for them, so they are not clickable yet:

- **Cases:** Siderra, EctoControl → `src/data/projects.json` → `url` (GASTREET links to its case page)
- **Resume file** (Resume, Download resume, Resume / CV) → `site.json` → `links.resume`
- **Telegram**, **Behance**, **LinkedIn** → `site.json` → `links`
- **Email**: the layout shows the placeholder `ana.kaz.design@example` → `site.json` → `links.email`

---

## For developers

```bash
npm install
npm run dev       # http://localhost:4321/ana-kaz-design-v1/
npm run build     # static files in dist/
npm run preview
```

- Requires Node 22.23.4 or newer.
- Structure: `src/pages/index.astro` (home) and `src/pages/projects/[slug].astro` (one page per file in `src/data/cases/`) → `src/components/` (Header, Hero, SelectedWork, ProjectCard, About, Footer, LangSwitch, BackToTop, Icon, Logo) and `src/components/case/` (CaseHero, CaseText, CaseSummary, CaseImage, CaseBand, InfoField, InfoTip, ProjectNav).
- No frameworks on the client: the header state, mobile menu, slideshows, “i” hints and back-to-top button are small inline scripts.
- `design-tokens/figma-variables.json` is the raw export of the Figma variables; `src/styles/tokens.css` was generated from it, names match the Figma Dev Mode code syntax.
- Deploy: `.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to the `gh-pages` branch. In the repository settings, **Pages → Source** must be *Deploy from a branch*, branch `gh-pages`, folder `/ (root)`.
- If you connect your own domain later, set `site` to it in `astro.config.mjs` and remove `base`.
