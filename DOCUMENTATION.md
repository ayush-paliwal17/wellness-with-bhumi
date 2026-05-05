# Bhumi Yoga Website Documentation

## Overview

This project is a simple and maintainable yoga instructor website built with:

- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Static content management** via a shared data file

The site includes a homepage, about page, blog section, and contact page. Content and image paths are centralized in `data/site.ts` for easy updates.

## Project Structure

```
app/
  about/page.tsx
  blog/
    [slug]/page.tsx
    page.tsx
  contact/page.tsx
  globals.css
  layout.tsx
  page.tsx
components/
  Footer.tsx
  Header.tsx
data/
  site.ts
public/
  images/
    about.svg
    blog.svg
    hero.svg
package.json
README.md
DOCUMENTATION.md
.env.example
next.config.ts
postcss.config.mjs
tsconfig.json
```

### `app/layout.tsx`

This is the root layout for the entire application.

- Defines the HTML structure and language.
- Imports global styles from `app/globals.css`.
- Includes the shared `<Header />` and `<Footer />` components.
- Sets page metadata such as the site title and description.

### `app/page.tsx`

This is the homepage. It contains:

- hero section with welcome text and call-to-action buttons
- instructor contact highlights
- featured service cards
- latest blog post previews
- a final CTA section to drive visitors to the contact page

It reads shared content from `data/site.ts`.

### `app/about/page.tsx`

The about page describes the instructor, services, and what visitors can expect.

- Uses the image path from `data/site.ts`
- Displays features defined in the `features` array
- Links to the contact page and blog page

### `app/contact/page.tsx`

The contact page contains direct contact details:

- phone
- email
- Instagram profile link

It uses the contact information from `data/site.ts` and includes a `mailto:` link for easy emailing.

### `app/blog/page.tsx`

This is the blog listing page.

- Renders a card for each blog post from `data/site.ts`
- Links to dynamic blog post pages
- Uses placeholder blog image assets

### `app/blog/[slug]/page.tsx`

This is the dynamic blog article page.

- Uses `generateStaticParams()` to create a page for every blog post
- Looks up a post by slug from `data/site.ts`
- Renders title, date, read time, image, and content
- Returns a 404 if the slug is not found

### `app/globals.css`

This file contains global Tailwind and CSS settings.

- Imports Tailwind CSS using `@import "tailwindcss";`
- Defines site colors and typography variables
- Sets default body styles
- Adds basic browser box-sizing rules

### `components/Header.tsx`

The header component renders the top navigation.

- Includes links to `/`, `/about`, `/blog`, and `/contact`
- Displays the site name pulled from `data/site.ts`
- Provides responsive top navigation styling

### `components/Footer.tsx`

The footer component renders site footer content.

- Shows site name and a short description
- Provides navigation and Instagram link
- Displays the current year automatically

### `data/site.ts`

This is the central data file for all editable content.

It includes:

- `site` — site name, tagline, description, and image paths
- `contact` — instructor name, phone, email, Instagram handle, and Instagram URL
- `features` — an array of service/benefit cards
- `blogPosts` — array of blog post objects used by `/blog` and `/blog/[slug]`

This is the main file to edit when updating site content.

### `public/images/`

Contains placeholder SVG images used in the landing page and blog.

- `hero.svg`
- `about.svg`
- `blog.svg`

Replace these files with real images or use the same paths for new assets.

### `package.json`

Defines project metadata, dependencies, and scripts.

Important scripts:

- `npm run dev` — start the local development server
- `npm run build` — build the app for production
- `npm start` — run the production build locally

### `next.config.ts`

This file contains any Next.js runtime configuration.

For this project it remains minimal, but it can be expanded with custom settings.

### `tsconfig.json` and `next-env.d.ts`

These files enable TypeScript support and configure TypeScript paths.

- `tsconfig.json` configures TypeScript compiler options
- `next-env.d.ts` contains Next.js type definitions

## Editing Content

### Change the site text and contact details

Open `data/site.ts` and update the values in the exported objects.

Examples:

- `site.name`
- `site.tagline`
- `site.description`
- `contact.phone`
- `contact.email`
- `contact.instagram`
- `blogPosts` array

### Add or update blog posts

Each blog post is a JavaScript object in `data/site.ts`.

Example post item:

```ts
{
  slug: "new-yoga-tips",
  title: "New Yoga Tips for Beginners",
  excerpt: "Short summary of the post.",
  date: "May 4, 2026",
  readTime: "3 min read",
  image: "/images/blog.svg",
  content: "Paragraph 1...\n\nParagraph 2...",
}
```

- `slug` becomes the blog page URL: `/blog/new-yoga-tips`
- `content` uses double newlines (`\n\n`) to separate paragraphs
- `image` should point to a file in `public/images/` or another public URL

### Update page images

Replace the files inside `public/images/` with your own SVG or PNG assets.

- Keep the same filenames, or update the path in `data/site.ts` and the app pages accordingly.

## Environment Variables

This project does not require environment variables by default, but you can add them later for features such as email form providers or remote APIs.

### Add a `.env.local` file

Create a `.env.local` file in the project root.

Example:

```env
NEXT_PUBLIC_SITE_TITLE="Bhumi Yoga"
NEXT_PUBLIC_CONTACT_EMAIL="hello@yogawithBhum9.com"
NEXT_PUBLIC_INSTAGRAM_URL="https://instagram.com/yogawithBhumi"
```

### Example `.env.example`

A ready-to-copy example is available in `.env.example`.

### Use env variables in code

Client-side variables must begin with `NEXT_PUBLIC_`.

Example in `app/page.tsx`:

```ts
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
```

Server-only env values can be used without the `NEXT_PUBLIC_` prefix in server-side files.

### Restart the server after changes

If you add or update `.env.local`, restart the Next.js development server for the changes to take effect.

## Running the Project

Install dependencies:

```bash
npm install
```

Start development:

```bash
npm run dev
```

Open the site in your browser:

```bash
http://localhost:3000
```

Create a production build:

```bash
npm run build
```

Run production locally:

```bash
npm start
```

## Deployment

This app is ready for deployment on free hosting providers like Vercel or Netlify.

### Deploy with Vercel

1. Sign in to Vercel.
2. Import the repository.
3. Use `npm install` and `npm run build` automatically.
4. Set any required environment variables in the Vercel dashboard.

## Extending the Project

These are the easiest next enhancements:

- Add a contact form using EmailJS or an API route
- Add a simple admin content editor or CMS
- Move blog posts to a database or headless CMS
- Add appointment scheduling or booking information
- Replace placeholder images with real photography or illustrations

## Files for quick reference

- `app/page.tsx` — homepage content and layout
- `app/about/page.tsx` — about page
- `app/blog/page.tsx` — blog list
- `app/blog/[slug]/page.tsx` — individual blog post page
- `app/contact/page.tsx` — contact page
- `components/Header.tsx` — navigation header
- `components/Footer.tsx` — footer section
- `data/site.ts` — editable text, contact details, blog posts, and image paths
- `public/images/` — placeholder images
- `app/globals.css` — global styles and theme tokens
- `package.json` — scripts and dependencies

## Notes

- This app is intentionally simple for easy maintenance.
- Editing `data/site.ts` is the fastest way to change content without touching page layouts.
- The project uses static generation for all pages to keep deployment fast and reliable.
