# Sikandar Afridi — Developer Portfolio

A personal developer portfolio built with React and Vite, featuring a clean editorial aesthetic, warm sage-green accents, and a responsive layout showcasing my projects, technical skills, professional experience, and education.

**Live site:** [my-port-polio-self.vercel.app](https://my-port-polio-self.vercel.app/)

## Preview

### Home
![Home](./public/screenshots/home.png)

### About
![About](./public/screenshots/about.png)

### Skills
![Skills](./public/screenshots/skills.png)

### Projects
![Projects](./public/screenshots/projects.png)

### Experience
![Experience](./public/screenshots/experience.png)

### Education
![Education](./public/screenshots/education.png)

### Contact
![Contact](./public/screenshots/contact.png)

## Features

- Editorial light theme with warm cream (`#fbfaf7`), soft sage (`#e7ebe2` / `#f0f2ec`), and charcoal ink (`#20262b`) typography
- Floating glassmorphism navigation bar with a scroll-synced active rail on desktop and a bottom dock + popover menu on mobile
- Categorized technical skills (Frontend, Backend, Databases, Tools & Platforms, AI/ML)
- Project showcase grid (including VideoTube Backend, Freelancer Marketplace, Outfit Virtual Assistant, Chat App, Cloth Store, and KitabAura) with tech stack tags and repository links
- Vertical editorial timelines for professional experience (highlighting current role at SoftEmblems) and education
- Working contact form powered by EmailJS with validation and toast notifications

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + Sass (`src/css/globals.scss`)
- **Icons:** `react-icons`
- **Navigation:** In-page anchor navigation with `IntersectionObserver`
- **Email:** `@emailjs/browser` + `react-toastify`

## Getting Started

Clone or download this project, then:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (`http://127.0.0.1:3000/`).

### Build for production

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to Vercel, Netlify, GitHub Pages, or any static host.

## Project Structure

```text
src/
  components/         UI components (navbar, footer, section layouts, cards)
  utils/
    data/             Portfolio content (personal info, projects, experience, education, skills)
    check-email.js    Email validation helper
  css/
    globals.scss      Editorial theme tokens, layout styles, and responsive rules
public/
  hero-profile.png    Transparent hero portrait
  favicon.svg         Custom sage-arch "S" favicon
  image/              Project thumbnails
  screenshots/        Preview screenshots used in this README
```

## Personalizing

All portfolio content lives in `src/utils/data/`:

- `personal-data.js` — name, bio, contact info, social links, resume
- `projects-data.js` — projects list
- `experience.js` — work history
- `educations.js` — education history
- `skills.js` — categorized skills list

## Contact

- **Email:** sikandarafd07@gmail.com
- **GitHub:** [github.com/khanafridi2244](https://github.com/khanafridi2244)
- **LinkedIn:** [Sikandar Khan Afridi](https://www.linkedin.com/in/sikandar-khan-afridi-b87a8123a/)

## License

This project is free to use as a personal portfolio template — feel free to fork it and make it your own.
