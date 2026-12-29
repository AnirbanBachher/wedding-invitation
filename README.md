# 💍 Wedding Invitation Website

An elegant, single-page wedding invitation built with **React + Vite**. Inspired by
classic Indian wedding invitation sites — hero with live countdown, couple intro,
events schedule, venue, photo gallery, and an RSVP form.

## ✏️ How to personalize

Everything you need to change lives in **one file**:

```
src/weddingConfig.js
```

Edit the names, date, venue, events, RSVP email, and gallery photos there.
No need to touch any other file.

## ▶️ Running it

You need **Node.js 18+** installed (it isn't on this machine yet).

Install Node from https://nodejs.org (or via `brew install node`), then:

```bash
cd ~/Projects/wedding-invitation
npm install        # one-time: downloads React + Vite
npm run dev        # starts a local server, usually http://localhost:5173
```

Open the URL it prints. Edits to files reload the page automatically.

## 🚀 Deploying (free)

Build the static site:

```bash
npm run build      # outputs to ./dist
```

Then drag the `dist/` folder onto **Netlify Drop** (https://app.netlify.com/drop),
or connect this folder to Netlify / Vercel / GitHub Pages. Same as the reference site.

## 📁 Structure

```
src/
  weddingConfig.js     ← EDIT THIS (all your content)
  App.jsx              ← section order
  components/          ← Hero, Couple, Events, Venue, Gallery, Rsvp, …
  styles/index.css     ← all styling (colors, fonts near the top)
```

## 🎨 Changing colors

Open `src/styles/index.css` — the palette is defined at the very top under
`:root` (`--gold`, `--rose`, `--blush`, etc.). Change those values to re-theme
the whole site.
