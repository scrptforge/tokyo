This project powers the **Tokyo Crafted** landing page built with Next.js, Tailwind CSS, and shadcn primitives.

- 🎯 **Purpose:** Showcase Tokyo Crafted's premium interior design offering with sections for hero messaging, about, services, work gallery, and CTA.
- 🎨 **Palette:** Warm interior-inspired tones lifted from the brand collateral (primary `#7c330e`, accents in the amber range `#f9d98b` and creams `#fdf3df`). Adjust section colors directly inside the section components while keeping global tokens untouched.
- 🔤 **Fonts:** Headings use `Dela Gothic One`, body copy uses `Inter` via `next/font` imports scoped through `lib/fonts.ts`.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

### Tailoring the landing page

- Each major section now lives under `components/sections/`. Update copy or layout in the relevant component (e.g., `hero.tsx`, `about.tsx`, `services.tsx`, `work-gallery.tsx`, `contact.tsx`).
- Navigation is handled by `components/navbar.tsx`, which anchors to the section IDs defined in the page.
- To tweak colors, adjust the inline hex values in the Tailwind class strings while keeping the global theme untouched (as required for v1).
- Replace the placeholder testimonial quotes or add media assets under `public/` (logo + `wg1.png`–`wg6.png` power the work gallery) and reference them with `next/image` for richer visuals.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
