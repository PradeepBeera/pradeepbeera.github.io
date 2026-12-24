# Pradeep Beera — Personal Portfolio

A modern, dark-first editorial portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Quick Start

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

> **Windows PowerShell tip:** If `npm` is blocked by execution policy, run `npm.cmd install` / `npm.cmd run dev`.

## Folder Structure

```text
├── index.html                  # SEO meta tags, Open Graph, fonts, favicon
├── vite.config.ts              # Vite + Tailwind v4 configuration
├── public/
│   ├── images/                 # (Create) Portrait, project screenshots, BusyFree & Lab visuals
│   └── resume/                 # (Create) Place Pradeep_Beera_Resume.pdf here
└── src/
    ├── index.css               # Design system tokens, grain & grid surfaces
    ├── main.tsx                # App entry point
    ├── App.tsx                 # Main layout + MotionConfig reduced-motion wrapper
    ├── data/
    │   └── portfolio.ts        # ★ SINGLE SOURCE OF TRUTH for all content & links
    └── components/
        ├── Navbar.tsx          # Sticky glass nav, scroll spy, mobile menu
        ├── Hero.tsx            # Opening statement, CTAs, 3 dimensions
        ├── OrbitalIdentity.tsx # Interactive geometric monogram (switches to portrait if set)
        ├── About.tsx           # Narrative + interactive journey snapshot
        ├── Experience.tsx      # Expandable timeline (Cognizant, Innodata, Infosys, Ozibook)
        ├── Skills.tsx          # Category-filtered capabilities (context key, no fake %)
        ├── Projects.tsx        # Filterable gallery + GitHub repository archive
        ├── ProjectModal.tsx    # Editorial case study drawer with conceptual flow
        ├── ProjectArtwork.tsx  # Bespoke SVG artwork fallbacks (swaps to real images)
        ├── BusyFreeSection.tsx # Dedicated BusyFree Creative Works showcase
        ├── Credentials.tsx     # Education, certifications & leadership
        ├── BeyondTheCode.tsx   # Filterable creative experiments / lab gallery
        ├── Contact.tsx         # Validated mailto composer + copy draft (honest static form)
        ├── Footer.tsx          # Minimal footer + back-to-top
        ├── CustomCursor.tsx    # Subtle desktop-only cursor ring
        └── ScrollProgress.tsx  # Hairline top scroll indicator
```

## Updating Your Details (One File!)

Open `src/data/portfolio.ts` to update everything without touching component files:

1. **Profile Portrait:** Drop your photo at `public/images/pradeep.jpg` and set `profile.avatarUrl` to `'./images/pradeep.jpg'`.
2. **Resume PDF:** Drop your PDF at `public/resume/Pradeep_Beera_Resume.pdf` and set `profile.resumeUrl` to `'./resume/Pradeep_Beera_Resume.pdf'`.
3. **LinkedIn & BusyFree URLs:** Paste your real URLs into `social.linkedin` and `social.busyfree`.
4. **Adding Projects or Screenshots:**
   - Drop images in `public/images/projects/`.
   - Add `imageUrl: './images/projects/your-file.png'` and `githubUrl` to any item in `projects`.
   - Update descriptions in `githubIndex` for the remaining GitHub repos once ready.
5. **BusyFree & Lab Visuals:** Drop real assets in `public/images/busyfree/` or `public/images/lab/` and set `imageUrl` on the matching entry.
6. **Employer Disclosure Review:** Review the Cognizant entry in `experience` against applicable employer disclosure guidelines before publishing.

## Deploying

- **Vercel / Netlify:** Connect this GitHub repository — both auto-detect Vite (`npm run build`, output folder `dist`).
- **GitHub Pages:** `vite.config.ts` already uses `base: './'`. Deploy the `dist/` folder via GitHub Actions (`actions/deploy-pages`) or `gh-pages`.
