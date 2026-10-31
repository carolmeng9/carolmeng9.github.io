# Carol Meng — Personal Website

React site built with [Vite](https://vitejs.dev/), deployed to GitHub Pages.

## Deploy

Push to `main` — GitHub Actions builds and deploys automatically.

Or deploy manually:

```bash
npm run deploy
```

(Ensure GitHub Pages is set to deploy from the `gh-pages` branch if using the manual script.)

## Adding content

### New experience

Edit `src/data/experience.js` and add an object:

```js
{
  id: 'my-role',
  title: 'Role Title, Organization',
  description: 'Short description (under ~30 words).',
  date: 'Jan 2025 - Apr 2025',
  media: '/images/projects/my-role.gif',  // image or GIF
  href: 'https://...',  // optional link
},
```

### New project

Edit `src/data/projects.js` and add an object:

```js
{
  id: 'my-project',
  title: 'Project Title',
  description: 'Short description (under ~30 words).',
  date: 'Jan 2025 - Apr 2025',
  media: '/images/projects/my-project.png',  // image or GIF (.jpg, .png, .gif, .webp, .svg)
  href: 'https://github.com/...',  // optional link
  featured: true,  // true = main Projects section; false = Other Projects
},
```

### Project media (images & GIFs)

Put files in `public/images/projects/` and set the `media` path on each entry, e.g.:

- `/images/projects/dcsil.gif` → `public/images/projects/dcsil.gif`
- `/images/projects/art-relighting.png` → `public/images/projects/art-relighting.png`

GIFs and still images both use the same `media` field. If a file is missing, a placeholder is shown automatically.

### New blog post

Create a file in `src/content/posts/`, e.g. `my-post.md`:

```md
---
title: My Post Title
date: 2026-03-01
excerpt: Optional short summary for the blog index.
---

Post content in **Markdown** here
```

The post appears on `/blog` automatically after build and deploy.

### Site info & links

Edit `src/data/site.js` for name, bio, social links, and image paths.

### Images

Place assets in `public/images/` (e.g. `public/images/photo.jpg` → use `/images/photo.jpg` in code).

## Project structure

```
src/
  components/     Reusable UI (Header, Hero, ProjectCard, …)
  content/posts/  Blog posts as Markdown
  data/           site.js, experience.js, projects.js, posts loader
  pages/          Home, Blog, BlogPost
public/images/    Static assets
```
