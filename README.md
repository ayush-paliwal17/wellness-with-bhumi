# bhumi Yoga Website

A simple, responsive yoga instructor website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and the **App Router**.

## Features

- Homepage with hero section and quick contact access
- About page describing the instructor and services
- Blog page with post previews and full article pages
- Contact page with phone, email, and Instagram details
- Central content management via `data/site.ts`
- Placeholder image assets in `public/images/`

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Update Content

Edit `data/site.ts` to change the instructor name, contact details, hero text, and blog posts. Use the `public/images/` folder for placeholder images.

For full project documentation, see `DOCUMENTATION.md`.

Environment variables can be defined in `.env.local`; a sample file is available at `.env.example`.

## Pages

- `/` — Homepage
- `/about` — About page
- `/blog` — Blog list
- `/blog/[slug]` — Individual blog article
- `/contact` — Contact page

## Build

To create a production build:

```bash
npm run build
```

## Deployment

This project is ready to deploy on free hosting platforms such as **Vercel** or **Netlify**. Later, you can migrate to AWS if you want.
