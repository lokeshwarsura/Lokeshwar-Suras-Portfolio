# Lokeshwar Sura · Projects on Display

![Three.js 0.170](https://img.shields.io/badge/Three.js-0.170-000000?logo=threedotjs&logoColor=white)
![Plain JavaScript](https://img.shields.io/badge/JavaScript-No%20framework-F7DF1E?logo=javascript&logoColor=black)
![esbuild 0.24](https://img.shields.io/badge/esbuild-0.24-FFCF00?logo=esbuild&logoColor=black)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?logo=vercel&logoColor=white)

**[Visit the site: lokeshwar-suras-portfolio.vercel.app](https://lokeshwar-suras-portfolio.vercel.app)**

[![Home screen: project screens floating in a ring above the name Lokeshwar Sura in 3D letters](docs/images/home.jpg)](https://lokeshwar-suras-portfolio.vercel.app)

A 3D product studio for my AI and full-stack projects. The real app screens float on displays, and you scroll through them one stop at a time. It is built with Three.js and plain JavaScript.

The page has these stops:

- **Start:** my name in 3D letters, with the project screens rotating around it. Drag the ring, use its arrows or pause it.
- **Projects:** one stop each for ten projects: what it does, how it works in four steps, what it is built with, and links where they exist.
- **More builds:** smaller projects.
- **Skills:** six layers, from frontend to shipping.
- **Background:** degree, internships and campus work.
- **Contact:** email, a copy-address button and GitHub.

<table>
<tr>
<td width="50%"><img src="docs/images/project.jpg" alt="Pitwall project stop with description, steps and screen"></td>
<td width="50%"><img src="docs/images/skills.jpg" alt="Skills stop with labelled layers in 3D"></td>
</tr>
<tr>
<td align="center"><b>A project stop</b></td>
<td align="center"><b>Skills as layers</b></td>
</tr>
</table>

<p align="center"><img src="docs/images/phone.jpg" alt="Home screen on a phone" width="260"><br><b>On a phone</b></p>

---

## Contents

1. [First-time setup](#1-first-time-setup)
2. [Everyday editing](#2-everyday-editing)
3. [Adding a project](#3-adding-a-project)
4. [Moving around the site](#4-moving-around-the-site)
5. [Deploying](#5-deploying)
6. [Project map](#6-project-map)
7. [Troubleshooting](#7-troubleshooting)
8. [Privacy notes](#8-privacy-notes)

## 1. First-time setup

You need **Node.js 18 or newer** from https://nodejs.org.

```bash
git clone https://github.com/lokeshwarsura/Lokeshwar-Suras-Portfolio.git
cd Lokeshwar-Suras-Portfolio
npm install
npm run build
npx serve dist
```

`npm run build` writes the site into `dist/`. `npx serve dist` shows it locally and prints the address; it asks to download the `serve` tool the first time. Open the page through that address, not by double-clicking `index.html`.

There is no auto-reload: after an edit, run `npm run build` again and refresh.

## 2. Everyday editing

All the words live in [`src/build.mjs`](src/build.mjs).

| I want to change… | Where |
| --- | --- |
| A project's text, steps, note or links | Its entry in the `S` list |
| Skills | The `skills` list |
| Internship displays in 3D | The `PLATES` list |
| Background, More builds, Contact | Their `<section>` in the HTML template |
| A screenshot | Replace the file in `src/img/` and `src/img/small/`, keeping the same name |
| Colours and layout | [`src/style.css`](src/style.css) |
| The preview image shown when the link is shared | `src/share.jpg` |

Screenshots are WebP. Each has a second, smaller copy in `src/img/small/` for phones. When a picture changes, the build gives it a new address, so returning visitors see the new one.

## 3. Adding a project

A project needs a change in both files.

1. Add an entry to `S` in `src/build.mjs`: name, description, four steps, technologies, an optional note and the links.
2. Add its screenshot names to `SCR`, **in the same position** as in `S`.
3. Put the pictures in `src/img/` and `src/img/small/`.
4. Update the stop numbers in `src/main.js`. The scene counts stops with fixed numbers (`M=11`, the camera positions `DIR` and `WIDE` for stops 11 to 14, and the `i==14` spacing), so these need to move up by one.
5. Run `npm run build` and scroll through every stop.

## 4. Moving around the site

| Action | How |
| --- | --- |
| Next or previous stop | Scroll, swipe, the Next and Back buttons, arrow left or right, Page Up or Down, Space |
| Jump to a project | **All projects** (called **Menu** on small screens) |
| Open a project from the home ring | Click its screen |
| Close the menu | Escape |

If the device asks for reduced motion, the ring does not rotate by itself and jumps are not animated. If the browser loses 3D graphics, the page falls back to a plain scrolling layout.

## 5. Deploying

1. Push this repository to GitHub.
2. In Vercel, import the repository. [`vercel.json`](vercel.json) already sets the build command and output folder.
3. Optional: set `SITE_URL` to your own domain for share previews and the sitemap. On Vercel it is filled in automatically if you leave it out.

## 6. Project map

```
src/
  build.mjs      All text and the HTML page; writes dist/
  main.js        3D scene, camera, scrolling and the home ring
  style.css      Layout, including phones and small windows
  name.ttf       Font for the 3D name
  share.jpg      Link preview image
  img/           Project screenshots (WebP)
  img/small/     Phone-size copies
vercel.json      Build settings, security headers and caching
```

## 7. Troubleshooting

| Problem | Fix |
| --- | --- |
| Blank page or no 3D | Open it through a local server, not as a file, and check that the browser allows WebGL |
| `no screen for …` during the build | None of that project's pictures were found in `src/img/`; Pitwall's picture is used instead |
| Build fails on a missing file | Every picture in `src/img/` needs a copy with the same name in `src/img/small/` |
| A new project sits in the wrong place | Check the order of `S` and `SCR`, and the numbers in `main.js` |

## 8. Privacy notes

- The app screens in this portfolio show sample data.
- The contact section shows an email address publicly. Change it in `src/build.mjs` if you fork this.
- The site has no analytics or contact form.
