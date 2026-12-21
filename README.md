# PMLab / ESMSCCG website

**Excited State & Multi Scale Computational Chemistry Group · IISER Tirupati**

[Live website](https://pmlabiisert.github.io/ESMSCCG/) · [Repository](https://github.com/pmlabiiserT/ESMSCCG) · [GitHub Actions](https://github.com/pmlabiiserT/ESMSCCG/actions)

This guide is for lab members who maintain the website. For a routine content update, start with the backup instructions, then use the [page guide](#3-page-guide) to find the file to edit.

## 1. Before you edit

The repository is `pmlabiiserT/ESMSCCG`. The main branch is `main`.

1. Open the repository on `main` and select **Code → Download ZIP**.
2. Save the ZIP outside the repository with a timestamp, for example `ESMSCCG_2026-12-22_1430.zip`. Record the latest commit ID alongside it.
3. Make your changes. Before pushing, confirm that you still have the backup and review the changed files.

Keep passwords, access tokens and recovery codes in the lab’s approved private storage. Never commit them to the repository.

If an update breaks the site, use the last working commit or the backup to restore the affected files. Review the differences first so you preserve other contributors’ work.

## 2. Project structure

The site uses Next.js App Router, React, TypeScript and Tailwind CSS. It has **eight main pages**, including Home. The four research topics share one page.

```text
ESMSCCG/
├── .github/workflows/                     GitHub Actions
├── app/
│   ├── layout.tsx                         Header, logos, metadata and viewport
│   ├── MenuBar.tsx                        Shared navigation
│   ├── globals.css                        Base styles and scrolling
│   ├── responsive.css                     Backgrounds and layout adjustments
│   ├── page.tsx                           Home
│   ├── components/
│   │   └── InteractiveScienceBackground.tsx
│   ├── about/
│   │   ├── page.tsx                       Team Leader
│   │   └── components/
│   │       └── QuantumFieldBackground.tsx
│   ├── research/page.tsx                   Research overview and topic views
│   ├── publications/page.tsx
│   ├── facilities/page.tsx
│   ├── team/page.tsx
│   ├── news/page.tsx
│   └── contact/page.tsx
├── public/photos/
│   ├── home_pic/
│   ├── about_pi_pic/
│   ├── research/
│   │   ├── top1.webp                      Multiscale overview
│   │   ├── thumbnails/                    Four topic thumbnails
│   │   ├── 1/                             Quantum chemistry
│   │   ├── 2/                             Molecular dynamics
│   │   ├── 3/                             Hybrid QM/MM
│   │   └── 4/                             Force fields
│   ├── publications/
│   ├── facilities/
│   ├── team/
│   │   └── alumni/
│   └── news/
├── next.config.ts                         Static export and base path
├── package.json                           Dependencies and scripts
└── package-lock.json                      Locked dependency versions
```

## 3. Page guide

Click a filename to open it on GitHub. Search for the indicated text with **Ctrl + F** or **Cmd + F**. Line numbers change as new content is added.

| Page | File | Where to edit |
|---|---|---|
| Home | [app/page.tsx](app/page.tsx) | Main heading, logo, introductory text and navigation cards. Search for `explore-section`. |
| Team Leader | [app/about/page.tsx](app/about/page.tsx) | PI photograph, academic profile, experience, grants, awards and external links. |
| Research | [app/research/page.tsx](app/research/page.tsx) | Introduction, four topics, software links and animations. See [research media](#5-research-media). |
| Publications | [app/publications/page.tsx](app/publications/page.tsx) | Year buttons, citations and DOI links. |
| Research Facilities | [app/facilities/page.tsx](app/facilities/page.tsx) | Search for `const facilities` and `softwares:`. Confirm hardware specifications and link each software name to its official website. |
| Team | [app/team/page.tsx](app/team/page.tsx) | Football field, member profiles and alumni. |
| News & Gallery | [app/news/page.tsx](app/news/page.tsx) | Search for `const newsItems` and `const gallery`. |
| Opportunities & Contact | [app/contact/page.tsx](app/contact/page.tsx) | Openings, contact details, links and embedded map. |

### Add a publication

1. Find the correct year and copy one complete publication card. Insert the new card at the top of that year.
2. Replace the authors, title, journal, year, volume, pages or article number, and DOI link. Open the link to confirm it leads to the correct paper.
3. For a new year, update the year navigation list and create a matching section. For example, `href="#year-2027"` must point to `id="year-2027"`.
4. If the paper should appear in Latest News, add a separate entry there.

### Update Team

- Crop profile photographs to a square. Place current member photos in `public/photos/team/` and alumni photos in `public/photos/team/alumni/`.
- Update the football field and the detailed profile together. Each player link must point to a unique profile ID on the page.
- Use `mailto:` links for email addresses and hyperlink football team references.
- When a member leaves, update the field, active profiles and alumni list. Check every reference before moving a photograph.

### Add news or a gallery event

- Insert new announcements at the beginning of `newsItems`. Copy a nearby entry and update `title`, `content`, `doi` and `note`.
- Enter only the DOI identifier in `doi`, for example `10.1039/d6cp03247h`. The page adds `https://doi.org/` automatically. Leave `doi` empty for announcements without a DOI.
- The page renders HTML in `content`. Review any markup before committing it.
- Add the newest event first in `gallery`. Use a separate folder where practical, such as `public/photos/news/2026_conference/`. Update the caption and image paths together.
- Test news scrolling, gallery navigation, enlarged images, zoom and the close button.

## 4. Layout and backgrounds

[app/layout.tsx](app/layout.tsx) imports [globals.css](app/globals.css) and [responsive.css](app/responsive.css). The shared header lives in `layout.tsx`. Edit [MenuBar.tsx](app/MenuBar.tsx) for menu links, hover, tap and close behaviour. Check the Home cards too when adding or renaming a page.

### Desktop layout on phones and tablets

The site deliberately keeps the desktop columns on smaller devices. The viewport in `app/layout.tsx` lets mobile browsers fit the layout to the available width while retaining pinch-to-zoom.

```tsx
export const viewport: Viewport = {
  width: 1280,
  initialScale: undefined,
};
```

Changing the viewport affects every page. If you switch to a device-width layout, check the Team football field, Team Leader heading, Contact columns and all four illustrated backgrounds before publishing.

### Background files

The image path is set on the `lab-art` element in each page’s TSX file. The corresponding `data-lab` selector in `app/responsive.css` controls opacity.

| Page | Image | Opacity |
|---|---|---:|
| Home | `public/photos/home_pic/1.webp` | 0.60 |
| Publications | `public/photos/publications/5.webp` | 0.90 |
| Research Facilities | `public/photos/facilities/1.webp` | 0.85 |
| News & Gallery | `public/photos/news/1.webp` | 0.80 |

The current artwork measures **1672 × 941 pixels**. The CSS height of `56.28vw` follows that aspect ratio. Keep the same proportions when replacing artwork. The design preserves the full width on tall screens, with a dark area below. Very wide screens can crop the top and bottom.

- **Latest News** uses `backdrop-filter: blur(4px)` behind the scrolling cards. Search for `backdrop-filter` in `app/responsive.css`. Keep the blur scoped to the cards so the camera stays sharp elsewhere.
- **Home** uses [InteractiveScienceBackground.tsx](app/components/InteractiveScienceBackground.tsx) for the moving cyan particles and connecting lines.
- **Team Leader** uses [QuantumFieldBackground.tsx](app/about/components/QuantumFieldBackground.tsx) for its animation.
- **Facilities** displays `public/photos/facilities/aryabhatta.png` as the FELUDA photograph. This is separate from the page background.

## 5. Research media

The [Research overview](https://pmlabiisert.github.io/ESMSCCG/research) uses `public/photos/research/top1.webp` and four circular thumbnails named `thumbnail_1.webp` through `thumbnail_4.webp` in `public/photos/research/thumbnails/`.

Each topic has a shareable URL with a hash. Keep the existing `slug` values so bookmarks continue to work. All topic files below are relative to `public/photos/research/`.

| Topic | Folder | Media in playback order |
|---|---|---|
| [Ground & Excited State Quantum Chemistry](https://pmlabiisert.github.io/ESMSCCG/research#topic_1_quantum_chemistry) | `1/` | `1.png`, `1_2.mp4`, `2_3.mp4`, `3_4a.mp4`, `3_4b.mp4`, `3_4c.mp4` |
| [Classical Molecular Dynamics Simulations of Biomolecules](https://pmlabiisert.github.io/ESMSCCG/research#topic_2_molecular_dynamics) | `2/` | `1.png`, `1_2.mp4`, `2_5.mp4`, `5_6.mp4`, `6_7.mp4` |
| [Hybrid QM/MM Calculations](https://pmlabiisert.github.io/ESMSCCG/research#topic_3_qm_mm) | `3/` | `1.png`, `1_2.mp4`, `2_3.mp4`, `3_4.mp4`, `4_5.mp4`, `5_6.mp4` |
| [Non-conventional Forcefield Developments](https://pmlabiisert.github.io/ESMSCCG/research#topic_4_force_fields) | `4/` | `1.png`, `1_2.mp4`, `2_3a.mp4`, `2_3b.mp4`, `4.png`, `5.png`, `5_6.mp4` |

Keep `2/7.png` available as the fallback image for the final molecular dynamics analysis video.

### Where to edit Research

Search [app/research/page.tsx](app/research/page.tsx) for these names.

| Search term | What it controls |
|---|---|
| `const introduction` and `const topics` | Introduction, headings, descriptions and topic IDs |
| `const software` | Software names and hyperlinks |
| `frames:` | Media filenames, captions and sequence |
| `Overview` and `TopicView` | Topic selection and individual views |
| `Sequence` and `usePlaybackClock` | Playback, timing and repeat behaviour |
| `Pathways` | Arrows between frames |
| `const details` and `const autoZoom` | Enlarged regions and automatic zoom |
| `ResearchFooter` | Research footer |
| `.pml-research` | Research-specific styling |

Preserve approved scientific wording and link all external software names. If you change a video, compare the first and last frames with adjacent steps. Check captions, arrows, pause, replay, zoom and the return link. Recheck crop coordinates whenever a plot or molecule moves within a frame.

## 6. Images, videos and links

Use WebP for backgrounds and thumbnails, PNG for detailed diagrams, and MP4 for animations. Compress media before uploading. Aim for less than 1 MB per research clip where possible while keeping scientific labels legible. Store original high-resolution files, raw trajectories and rendering projects separately.

Keep filenames and capitalisation consistent. Search the repository for references before deleting older files or renaming an asset.

For a file stored at `public/photos/news/2026_conference/group.webp`, the browser-facing path is `/ESMSCCG/photos/news/2026_conference/group.webp`. Omit `public` from the URL.

For internal Next.js navigation, follow the existing `Link` convention.

```tsx
<Link href="/research">Research</Link>
```

## 7. Run locally

Install Node.js and npm. From a terminal, clone the repository and start the development server.

```bash
git clone https://github.com/pmlabiiserT/ESMSCCG.git
cd ESMSCCG
npm ci
npm run dev
```

Open [http://localhost:3000/ESMSCCG/](http://localhost:3000/ESMSCCG/). If the terminal reports another port, use that port with the same path.

Stop the development server with **Ctrl + C** before running the checks in the same terminal.

```bash
npm run lint
npm run build
```

[next.config.ts](next.config.ts) sets `output: "export"`, `basePath: "/ESMSCCG"` and `images.unoptimized: true`. The production build writes static files to `out/`. Review all asset paths and the deployment workflow before changing these settings.

## 8. Publish through GitHub

1. Open the relevant file and select the pencil icon. Upload any new media to its intended folder.
2. Review the changes. For Markdown, use **Preview** to check headings, links and tables.
3. Commit with a specific message, such as `Add conference photographs to News and Gallery`. If working on a branch, review and merge the changes into `main`.
4. Check [GitHub Actions](https://github.com/pmlabiiserT/ESMSCCG/actions) for the deployment result. If a run fails, open the failed step and read the error before retrying.
5. Check the [live website](https://pmlabiisert.github.io/ESMSCCG/). If old content remains visible, try a hard refresh with **Ctrl + Shift + R**.

## 9. Final checks

For layout changes, test a phone, tablet, laptop and desktop. In Chrome, open Developer Tools with **F12**, toggle the device toolbar with **Ctrl + Shift + M**, enter a size and reload. Useful sizes include 390 × 844, 768 × 1024, 1366 × 768, 1920 × 1080 and 2560 × 1080.

- [ ] The backup and last working commit are available.
- [ ] Scientific wording, names, dates, citations and links are correct.
- [ ] The shared menu opens and closes with mouse and touch.
- [ ] Backgrounds, headings, photographs and Team labels appear in the intended positions.
- [ ] Research animations, controls and enlarged views work.
- [ ] Latest News scrolls and gallery photos open correctly.
- [ ] The flag counter, copyright and contact information remain intact.
- [ ] Deployment succeeded and the live page shows the intended changes.

## 10. Handover notes

Keep this guide current when you change page routes, asset names, shared styles or deployment settings. Record any unfinished work and the location of the original media in the lab’s private handover notes.
