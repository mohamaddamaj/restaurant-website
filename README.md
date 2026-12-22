# Bella Vista — Restaurant Website

**Live demo:** https://restaurant-website-five-ivory.vercel.app

> Demo project. Bella Vista is a fictional restaurant: its address, contact details, reviews and ratings are sample content.

Modern restaurant website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, categories, reviews, gallery preview |
| `/menu` | Digital menu with filters and search |
| `/reservation` | Table booking with validation |
| `/order` | Takeaway cart + WhatsApp checkout |
| `/gallery` | Photo gallery with filters |
| `/about` | Restaurant story and team |
| `/contact` | Contact form and map |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for SEO (e.g. `https://yourdomain.com`). Defaults to the live demo URL in production |
| `RESEND_API_KEY` | Optional | Sends reservation/contact emails via [Resend](https://resend.com) |
| `RESTAURANT_NOTIFY_EMAIL` | Optional | Inbox for form submissions (defaults to restaurant email) |

Without `RESEND_API_KEY`, forms still work — submissions are logged in development and return success to the user.

## Customize your restaurant

Edit **`data/restaurant.ts`** for name, phone, email, address, hours, and map.

Edit **`data/menu.ts`** for menu categories and items.

Edit **`data/gallery.ts`** and **`data/home.ts`** for gallery and homepage content.

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## Deploy

Deploy to [Vercel](https://vercel.com) and set `NEXT_PUBLIC_SITE_URL` to your production domain.
