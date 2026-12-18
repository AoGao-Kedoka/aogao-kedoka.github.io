# Ao Gao – Portfolio

Personal portfolio website, deployed to <https://aogao-kedoka.github.io>.

## Project structure

```
src/
├── data/         # All site content (profile, experience, education, projects)
├── components/   # Reusable UI building blocks (Navbar, Section, Timeline, ProjectCard, …)
├── sections/     # Page sections composed from components + data
├── styles/       # Global styles and design tokens (CSS variables)
├── App.js        # Page layout
└── index.js      # Entry point
public/imgs/      # Project images
```

To update content, edit the files in `src/data/` — no component changes needed.

## Development

```bash
npm install
npm start       # dev server
npm test        # run tests
npm run deploy  # build and publish to the gh-pages branch
```

## License

MIT
