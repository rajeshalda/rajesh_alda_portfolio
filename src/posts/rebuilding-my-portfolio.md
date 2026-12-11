---
title: Rebuilding my portfolio with React and Vite
date: 2026-11-20
summary: Moving from a single HTML page to a React + Vite app with smooth scrolling, motion, and a custom cursor.
tags: [React, Vite, Design]
---

My old portfolio was a single `index.html` file. It worked, but every change felt like surgery. So I rebuilt it.

## The stack

- **React + TypeScript** for components
- **Vite** for a fast dev server and tiny builds
- **Tailwind CSS** for styling
- **Framer Motion** for animation
- **Lenis** for smooth scrolling

The whole site builds to well under half a megabyte.

## A small detail I like

The custom cursor uses a spring so it trails the mouse slightly:

```ts
const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
```

It grows when you hover anything clickable — a tiny touch that makes the page feel alive.

## Hosting

It deploys to **Vercel** on every push to `main`. Free, fast, and zero config.
