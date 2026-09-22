# Blink Adventures India

A production-ready React + Vite recreation of the Blink Adventures India travel website.

## Features

- React 18 + Vite
- Tailwind CSS
- React Router DOM v6
- Framer Motion animations
- Lucide React icons
- Fully responsive design
- SEO meta tags and accessible markup
- Vercel-friendly routing with `vercel.json`

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Deploy

This project is ready to deploy directly to Vercel, Netlify, Hostinger, or GitHub Pages.

Set `VITE_API_URL` to the deployed backend API URL before building. For local development,
copy `.env.example` to `.env` and run the backend on port 5000.

## Structure

- `src/`
  - `assets/`
  - `components/`
  - `pages/`
  - `layouts/`
  - `App.jsx`
  - `main.jsx`

## Notes

- No Lovable-specific dependencies or wrappers are included.
- Routes work correctly on refresh thanks to client-side routing.
- The contact form is configured for production-ready action via WhatsApp and email links.
