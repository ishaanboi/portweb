# Ishaan Pant | Portfolio

My personal portfolio, covering my experience, projects and tech stack, with an interactive 3D keyboard and scroll animations.

**Live site:** [ishaanpant-portfolio.vercel.app](https://ishaanpant-portfolio.vercel.app)

![Portfolio preview](public/assets/nav-link-previews/landing.png)

## Features

- **3D keyboard**: an interactive Spline scene with skills as keycaps that show details on hover.
- **Animations**: scroll, hover and reveal effects with GSAP and Framer Motion.
- **Space theme**: a particle background with dark and light modes.
- **Contact form**: validated with Zod and delivered by email through Resend.
- **Responsive**: works on desktop and mobile.

## Tech stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS, shadcn/ui, Aceternity UI
- **Animation**: GSAP, Framer Motion, Spline
- **Other**: Resend, Zod

## Running locally

```bash
git clone https://github.com/ishaanboi/portweb.git
cd portweb
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

To send email from the contact form, add a [Resend](https://resend.com) key to `.env.local`:

```bash
RESEND_API_KEY=your_key
```

## Editing content

| What | Where |
| --- | --- |
| Name, links, SEO | `src/data/config.ts` |
| Experience, education, achievements | `src/data/constants.ts` |
| Projects | `src/data/projects.tsx` |
| Tech stack cards | `src/components/sections/skills.tsx` |

## Credits

Based on the open-source [portfolio template](https://github.com/Naresh-Khatri/Portfolio) by Naresh Khatri.
