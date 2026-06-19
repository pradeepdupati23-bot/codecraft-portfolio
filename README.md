# CodeCraft Portfolio

A premium portfolio website for **Dupati Pradeep**, designed as an enterprise-ready showcase for frontend development, prompt engineering, and AI-driven product experiences.

## Included Files

- `index.html` — complete single-page portfolio layout
- `styles.css` — dark mode, glassmorphism, responsive design, and animation styles
- `script.js` — interactivity, custom cursor, hero slider, resume download, modal logic, and animations
- `manifest.json` — PWA-ready manifest
- `service-worker.js` — service worker registration skeleton

## Features

- Modern hero with animated slider, dynamic typing, particle background, glassmorphism card, and scroll indicator
- Recruiter-friendly sections: Resume preview/download, contact CTA, availability badge, professional stats, career roadmap, certifications, project metrics
- Advanced sections: About, Education, Skills, Experience, Projects, Certifications, Achievements, Services, Technology Stack, Learning Journey, Career Goals, Testimonials, Resume, Contact
- Premium UI enhancements: Dark/Light mode, custom cursor, page loader, scroll progress bar, GSAP animations, AOS scroll reveals, mobile-first responsiveness
- SEO optimized meta tags and accessible semantic markup
- PWA-ready structure and GitHub Pages / Netlify deployment guidance

## Setup

1. Open the project in your code editor.
2. No build tools are required; the site is static.
3. Open `index.html` in a browser for local preview.

## Deployment

### GitHub Pages

1. Create a GitHub repository for the project.
2. Push all files to the repository.
3. In repository settings, enable GitHub Pages from the `main` branch or `gh-pages` branch.
4. Set the site source to `/ (root)`.
5. Visit the provided GitHub Pages URL.

### Netlify

1. Sign in to Netlify and create a new site from Git.
2. Connect your repository.
3. Set the build command to none or leave blank.
4. Set publish directory to `/`.
5. Deploy and verify the live URL.

## Notes

- The resume download uses a generated text file for instant access. You can replace the download logic with an actual PDF file.
- The service worker is registered for PWA readiness and can be extended for offline caching.
- For production, add optimized icons (`icon-192.png`, `icon-512.png`) in the project root.
