# Lokeshwar Sura's Portfolio

**Live site: https://lokeshwar-suras-portfolio.vercel.app**

A 3D portfolio for Lokeshwar Sura, software and AI engineer. The projects circle on floating displays that show the real apps, followed by skills, internships and contact details. It runs on Three.js and plain JavaScript, with no framework.

## Project layout

| Path | What it holds |
| --- | --- |
| `src/build.mjs` | Build script. All text, project details and the HTML page. |
| `src/main.js` | The 3D scene, camera, scrolling and home page rotation. |
| `src/style.css` | Layout and look, including the phone and small-window rules. |
| `src/img/` | Project screenshots as WebP. |
| `src/img/small/` | Phone-size copies of the screenshots. |
| `src/name.ttf` | Font used for the 3D name lettering. |
| `vercel.json` | Security headers and caching rules for Vercel. |

## Build locally

Requires Node.js 18 or newer.

```
npm install
npm run build
```

The finished site is written to `dist/`.

## Updating the site

Vercel builds and deploys this repository from the `main` branch. Every push to `main` updates the live site, so only push changes you want public.

## Deploying elsewhere

Set `SITE_URL` to the full address before building, for example `SITE_URL=https://example.com npm run build`. This fills in the canonical link, share picture and sitemap. The headers in `vercel.json` apply only on Vercel.

## Notes

The app screens shown in the portfolio use sample data. Live apps are linked from each project.
