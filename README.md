# Sikandar Afridi — Developer Portfolio

A personal portfolio website built with React and Vite, showcasing my work as a
Frontend / MERN Stack Developer — projects, skills, experience, and education,
all in one place.

**Live site:** _add your deployed link here once it's live_

## Preview

### Home
<img width="1841" height="825" alt="home" src="https://github.com/user-attachments/assets/91d09185-3363-4046-af2f-5699cd7106f8" />



### About
<img width="1920" height="628" alt="about" src="https://github.com/user-attachments/assets/12095bdc-05b6-49a4-9692-dbfdf9d954e8" />

### Experience
![Experience section](./public/screenshots/experience.png)

### Skills
<img width="1857" height="919" alt="skills" src="https://github.com/user-attachments/assets/56a7d56c-70b7-445e-b621-45167a8076a0" />


### Projects
<img width="1881" height="924" alt="projects" src="https://github.com/user-attachments/assets/ba2c03df-6496-46ee-9aed-e6ae5e8586f2" />


### Education
<img width="1394" height="855" alt="education" src="https://github.com/user-attachments/assets/6c996dc7-6f62-48c2-a656-ec7800224390" />


### Contact
<img width="1867" height="896" alt="contact" src="https://github.com/user-attachments/assets/f633eca1-5243-4608-9214-f8285dcb1335" />


## Features

- Responsive, dark-themed UI with a light/dark mode toggle
- Animated fixed navbar with scroll-based active-section highlighting
- Projects section with tech-stack icons, live/demo/GitHub links
- Categorized skills section (Frontend, Backend, Databases, Tools & Platforms, AI/ML)
- Experience and education timeline
- Contact section with working email form

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS
- **Icons:** react-icons
- **Navigation:** in-page anchor navigation with `IntersectionObserver`
- **Email:** EmailJS (contact form)

## Getting Started

Clone or download this project, then:

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Outputs a static site to `dist/`, deployable to Vercel, Netlify, GitHub Pages,
or any static host.

## Project Structure

```
src/
  components/         UI components (navbar, sections, cards)
  utils/
    data/               Your content - personal info, projects, skills, etc.
    tech-icon-map.js    Tech-stack icon lookup for project cards
    skills-icon-map.jsx Icon lookup for the skills section
  css/                  Global styles
public/
  screenshots/          Preview images used in this README
```

## Personalizing

All your content lives in `src/utils/data/`:

- `personal-data.js` — name, bio, contact info, social links, resume
- `projects-data.js` — your projects
- `experience.js` — work history
- `educations.js` — education history
- `skills.js` — categorized skills list

## Contact

- **Email:** sikandarafd07@gmail.com
- **GitHub:** [github.com/khanafridi2244](https://github.com/khanafridi2244)
- **LinkedIn:** [Sikandar Khan Afridi](https://www.linkedin.com/in/sikandar-khan-afridi-b87a8123a/)

## License

This project is free to use as a personal portfolio template — feel free to
fork it and make it your own.
<img width="1920" height="628" alt="about" src="https://github.com/user-attachments/assets/a34d5c1c-027f-4521-a30a-bd8838935b88" />
