# React Portfolio (Vite)

This project was converted from a Next.js portfolio template to a plain React + Vite app.

## Setup

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site into the `dist/` folder, which you can deploy anywhere
(Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.)

## Personalizing content

All your info lives in `src/utils/data/`:
- `personal-data.js` — name, bio, email, social links, resume link
- `projects-data.js` — your projects
- `educations.js` — education history
- `experience.js` — work experience
- `skills.js` — tech skills
- `contactsData.js` — contact form config

Replace images in `public/` (e.g. `profile.png`, `public/image/*.jpg`) with your own.

## Notes on the conversion

- `next/image` → `<img>`
- `next/link` → `<a>`
- Removed Next.js server-side blog fetch; now done client-side via `useEffect` in `src/App.jsx`
- Set `personalData.devUsername` in `personal-data.js` if you want the Blog section
  (pulls from dev.to API) to show — otherwise it's hidden automatically
- Lottie animation JSON files moved to `src/assets/lottie/` (imported as real modules)

## Known limitation

This project was converted in a sandboxed environment without network access, so
`npm install` / `npm run build` could not be run to verify it end-to-end. Please run
`npm install && npm run dev` locally as your first step — if you hit any import
errors, they're most likely a stray path issue and quick to fix. Let me know if you
hit anything and paste the error.
