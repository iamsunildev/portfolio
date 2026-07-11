# Portfolio — Sunil J

A personal portfolio website with a bold neubrutalist design, built with **TanStack Start**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. All content (bio, skills, experience, projects, achievements, and education) is driven from a single data file, making it easy to keep up to date.

## Live URL

🌐 **[View the live site](https://your-portfolio-url.example.com)**

> Replace the link above with your deployed site URL (e.g. your Cloudflare Pages / Vercel domain).

## Tech Stack

- **Framework:** [TanStack Start](https://tanstack.com/start) + [TanStack Router](https://tanstack.com/router) (file-based routing)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [lucide-react](https://lucide.dev/) icons
- **Components:** [shadcn](https://ui.shadcn.com/)-style primitives with `class-variance-authority`
- **Build tool:** [Vite](https://vite.dev/)
- **Testing:** [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)
- **Tooling:** [ESLint](https://eslint.org/) ([tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint)) + [Prettier](https://prettier.io/)

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script                    | Description                                        |
| ------------------------- | -------------------------------------------------- |
| `npm run dev`             | Start the dev server on port 3000                  |
| `npm run build`           | Build the application for production               |
| `npm run preview`         | Preview the production build locally               |
| `npm run test`            | Run the test suite with Vitest                     |
| `npm run lint`            | Lint the codebase with ESLint                      |
| `npm run format`          | Format with Prettier and auto-fix ESLint issues    |
| `npm run check`           | Check formatting with Prettier                     |
| `npm run generate-routes` | Regenerate the TanStack Router route tree          |

## Customizing Your Content

All portfolio content lives in a single file: [`src/data/resume.ts`](src/data/resume.ts). Update the exported `resume` object to change:

- Name, title, summary, and profile photo
- Contact details (email, phone) and social links (GitHub, LinkedIn, LeetCode)
- Stats, skills, work experience, projects, achievements, and education

### Assets

Place static assets in the `public/` directory:

- `public/me.jpeg` — profile photo (referenced by `resume.photoUrl`)
- `public/resume.pdf` — downloadable résumé (referenced by `resume.resumeUrl`)

## Project Structure

```
src/
├── components/       # UI sections (hero, skills, experience, projects, etc.)
│   └── ui/           # Reusable primitives (button, badge, card)
├── data/
│   └── resume.ts     # Single source of truth for all portfolio content
├── lib/              # Utilities
├── routes/           # File-based routes (__root.tsx, index.tsx)
└── styles.css        # Tailwind + neubrutalist theme tokens
```

## Building For Production

```bash
npm run build
```

The build output can be deployed to any static/SSR host such as Cloudflare, Vercel, or Netlify.

## Learn More

- [TanStack Start documentation](https://tanstack.com/start)
- [TanStack Router documentation](https://tanstack.com/router)
- [Tailwind CSS documentation](https://tailwindcss.com/)
