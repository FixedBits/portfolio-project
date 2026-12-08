# Portfolio

My personal portfolio site, built to show my web projects in one place. Mobile-first, with a dark navy design, frosted project cards, and a layout that adapts from phone to desktop.

**Live site:** https://fixedbits.github.io/portfolio-project/

## Features

- Mobile-first responsive layout with phone, tablet, and desktop breakpoints
- Sticky navigation with smooth scrolling and a fading, blurred background
- Project cards built from a data file, split into featured projects and an Also built section
- Soft background glow and frosted project cards
- Clickable contact links with icons

## Tech Stack

- React with Vite
- Tailwind CSS
- react-icons
- Deployed with GitHub Pages (gh-pages)

## Notes

- Project info is stored in `src/data/projects.js` and rendered with one reusable card component.
- Theme colors are defined once in `src/index.css`.
- Deployed with `npm run deploy`, which builds the site and publishes the `dist` folder to the `gh-pages` branch.

## Author

Built by [FixedBits](https://github.com/FixedBits).
