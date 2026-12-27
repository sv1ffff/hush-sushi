# Hush

A one-page site for a fictional sushi restaurant: the menu with a live search, the chef, a reservation form, a short story strip and the contact details, all on a single scroll.

**Live demo:** https://hush.saiff.cyou

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS 4
- Static export, deployed on Cloudflare Pages

## What's inside

- Full-bleed hero and a menu section with instant search over the dishes
- Reservation modal and a contact form, both with local validation
- Chef band, story strip and home cards for the sections below the fold
- Reveal-on-scroll animations written in CSS, with reduced-motion respected

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` writes the static site to `out/`.

## Note

A concept project: the restaurant, address, prices and reviews are fictional. Built as a front-end and design exercise.

Deploys: Cloudflare Pages project `hush-sushi-git` runs `npm run build` and publishes `out/` on every push to `main`.
