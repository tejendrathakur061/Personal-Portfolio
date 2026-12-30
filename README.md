<div align="center">

<img src="public/images/portrait.png" alt="Tejendra Jadon" width="120" height="120" />

# Tejendra Jadon · Portfolio

**MERN full stack developer — React interfaces, Node/Express APIs, MongoDB data.**

A single-page portfolio built by hand: no page builder, no template, no UI kit shipped as-is.

[![Live site](https://img.shields.io/badge/Live_site-personal--portfolio--theta--two--97.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://personal-portfolio-theta-two-97.vercel.app/)

[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_3-0EA5E9?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion_11-E10098?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

---

## ✦ Overview

A focused, one-page portfolio for a full stack developer: the story up top, the tooling and
experience in the middle, shipped projects and contact details at the bottom. Built as a real
front-end codebase — component boundaries, a single content source, accessible navigation and a
warm, light-only editorial theme that meets WCAG AA contrast.

- **One page, seven sections** — hero, about, skills, experience, projects, education, contact.
- **Content lives in one file** (`src/data/resume.js`), so copy changes never touch layout code.
- **Accessible by default** — skip link, single `<h1>`, labelled landmarks, focus-visible rings,
  a focus-trapped mobile menu and `prefers-reduced-motion` support.
- **Fast** — static output, self-hosted variable font, no runtime CSS framework, ~102 kB of
  gzipped JavaScript.

## 🧩 What's inside

| Section | What it shows |
| --- | --- |
| **Hero** | Role, positioning line, résumé download, portrait and availability at a glance |
| **About** | Short background plus a fact list: location, experience, availability, focus |
| **Skills** | Four groups — languages, frontend, backend & data, tools — each with brand marks |
| **Experience** | Timeline of roles with period, location and the work done in each |
| **Projects** | Four shipped or self-built products with stack tags and live/GitHub links |
| **Education** | Degree and schooling on the same timeline language as experience |
| **Contact** | Email, phone, LinkedIn and GitHub, with a direct call to action |

## 🛠 Tech stack

| Layer | Choice |
| --- | --- |
| **UI** | React 18 (JavaScript, `.jsx`), React DOM |
| **Build** | Vite 5 with `@vitejs/plugin-react` |
| **Styling** | Tailwind CSS 3 + a small set of CSS custom properties for colour tokens |
| **Motion** | Framer Motion for reveal, stagger and menu transitions |
| **Icons** | `lucide-react` for UI icons, `react-icons` for technology brand marks |
| **Type** | Instrument Serif (display), Fraunces (About section), Plus Jakarta Sans Variable (body), self-hosted via `@fontsource` |
| **Quality** | Semantic HTML, ARIA where it earns its place, reduced-motion and contrast checks |

## 🚀 Getting started

```bash
# 1. Clone
git clone https://github.com/tejendrathakur061/Personal-Portfolio.git
cd Personal-Portfolio

# 2. Install
npm install

# 3. Develop (http://127.0.0.1:5173)
npm run dev

# 4. Production build
npm run build      # → dist/
npm run preview    # serve the build locally
```

> **Requires** Node.js 18 or newer.

### Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Vite dev server with HMR on `127.0.0.1:5173` |
| `npm run build` | Production bundle into `dist/` |
| `npm run preview` | Serves the built bundle for a final check |

## 📁 Project structure

```text
.
├── index.html                 # document shell + SEO meta and JSON-LD
├── public/
│   ├── images/                # portrait and project imagery
│   └── resume.pdf             # downloadable résumé
├── src/
│   ├── App.jsx                # page composition and skip link
│   ├── main.jsx               # React root, font import, motion config
│   ├── index.css              # design tokens, base styles, component classes
│   ├── components/
│   │   ├── Header.jsx         # sticky pill nav, monogram, CTA
│   │   ├── MobileNav.jsx      # focus-trapped full-screen menu
│   │   ├── Hero.jsx           # headline, actions, portrait
│   │   ├── About.jsx          # background + fact list
│   │   ├── Skills.jsx         # grouped stack with brand icons
│   │   ├── Experience.jsx     # role timeline
│   │   ├── Projects.jsx       # project cards with links
│   │   ├── Education.jsx      # study timeline
│   │   ├── Contact.jsx        # contact channels
│   │   ├── Footer.jsx         # closing line and social links
│   │   ├── SocialLinks.jsx    # shared social row
│   │   └── ui/
│   │       ├── Section.jsx    # eyebrow, title, description wrapper
│   │       ├── motion.jsx     # Reveal / Stagger primitives
│   │       └── skillIcons.js  # shared icon maps for hero and skills
│   ├── data/
│   │   └── resume.js          # single source of truth for all content
│   └── hooks/
│       └── useActiveSection.js# scroll-spy for the nav
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🎨 Design system

The site is light-only: warm paper, ink and terracotta. There is no dark theme.
Colours are CSS channels in `src/index.css`, consumed by Tailwind as `rgb(var(--token) / alpha)`,
so opacity modifiers work everywhere.

| Token | Value |
| --- | --- |
| `--bg` | `#F6F3EC` warm paper |
| `--surface` | `#FFFFFF` |
| `--text` | `#14110F` ink |
| `--muted` | `#5B554C` |
| `--accent` | `#C2410C` terracotta |
| `--border` | `#E3DDD1` |
| `--ink` | `#14110F` ink panels (buttons, cards) |
| `--cream` | `#F6F3EC` text on ink |

Body text and meta labels hold at least 4.5:1 on the paper background, and white text on the
accent colour stays above 5:1. Motion is opt-out: every animation is skipped when the visitor asks
for reduced motion.

## ☁️ Deployment

Live site: **https://personal-portfolio-theta-two-97.vercel.app/**

The project is a static Vite build, so any static host works. For Vercel:

1. Import the repository, framework preset **Vite**.
2. Build command `npm run build`, output directory `dist`.
3. The résumé download buttons use `public/resume.pdf`. Replace that file when you update your
   résumé; the link does not need to change.

## 📬 Connect

[![LinkedIn](https://img.shields.io/badge/LinkedIn-tejendra--jadon-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/tejendra-jadon)
[![GitHub](https://img.shields.io/badge/GitHub-tejendrathakur061-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/tejendrathakur061)
[![Email](https://img.shields.io/badge/Email-tejendrathakur061%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:tejendrathakur061@gmail.com)

---

<div align="center">

Designed and built by **Tejendra Jadon** · Jaipur, India

<sub>Content, résumé data and imagery are personal property. The code is shared for reference.</sub>

</div>
