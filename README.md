# Roshaun N U | Developer Portfolio

A responsive, animated portfolio website showcasing my projects, skills, experience and achievements.

**Live site:** https://portfolio-roshaunnu.vercel.app/

## Features

- 3D hero graphic that responds to the mouse
- Scroll reveal animations and an animated navigation indicator
- Interactive skill categories and project cards with custom artwork
- Magnetic buttons and a cursor glow effect
- Responsive layout with reduced-motion support
- Contact form that opens the visitor's email app

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18, Vite |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, CSS 3D transforms |
| Icons | Lucide React |
| Hosting | Vercel |

## Getting Started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Roshaun18/portfolio.git
cd portfolio
npm install
npm run dev
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build |

## Project Structure

```
src/
├── App.jsx        # Page sections
├── Nav.jsx        # Navigation bar
├── Hero.jsx       # Hero section and 3D graphic
├── Projects.jsx   # Project cards and artwork
├── ui.jsx         # Reusable components
├── data.js        # Links, skills, projects and achievements
├── index.css      # Theme and global styles
└── main.jsx       # Entry point
```

## Customization

Most content lives in `src/data.js`, including contact links, skills, projects and achievements. The introduction is in `src/Hero.jsx`, and the About and Experience text is in `src/App.jsx`.

## Author

**Roshaun N U**, Computer Science Engineer and Full Stack Developer
GitHub: [@Roshaun18](https://github.com/Roshaun18)
