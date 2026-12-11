# Shubho Bibaho — Surajit & Susmita (Royal Wedding Invitation)

Responsive **Desktop + Mobile** interactive Bengali-heritage wedding invitation in **English**, built with **React + Vite**, styled in deep red velvet (`#5c0d1a`), royal gold (`#e2bf74`), and ivory (`#fbf4e4`).

## Interactive Features
- **Click/Tap Anywhere to Bloom Flowers**: Clicking or tapping anywhere spawns an animated royal blossom (marigold, crimson rose, lotus, or jasmine) with scattering petals at your pointer coordinates.
- **Auto-Playing Wedding Song (`tb8gf_5Sugw`)**: Tapping **"Tap to part the curtains"** automatically starts **"Rote Gachey Khobor (Sarva Mangala)" — Rupak Tiary** (`https://youtu.be/tb8gf_5Sugw`) via a persistent YouTube IFrame API player. Drop `song.mp3` into `public/audio/song.mp3` if you prefer direct local MP3 playback.
- **Pre-Rendered SVG Artwork**: All Rajbari, gate, door, Thakur Dalan, festivity, Jalsaghar, parchment map, Ganesh, shankha, laal-paar, filigree, and topor-mukut illustrations are pre-rendered once to `@2x` PNG images behind the gold alpona loader.
- **Responsive Desktop & Mobile**: Fluid layout from `320px` phones to wide desktop monitors, with a responsive 3D festivities carousel and 2-column venue map on desktop.

## Adding Your Photos

Drop your photos into `public/photos/` using these filenames before deploying to Vercel:

- `public/photos/story-1.jpg`
- `public/photos/story-2.jpg`
- `public/photos/story-3.jpg`
- `public/photos/story-4.jpg`

If any photo file is not added yet, **"Our Story"** automatically displays illustrated scenes inside the golden jharokha arches.

## Editing Wedding Details

All names, dates, times, venues, dress codes, Google Maps link, and the YouTube song URL live in one file:

- `src/data/weddingData.js`

## Deploying to Vercel

### Option 1: Vercel CLI
```bash
npm install
npx vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Extract this zip into a folder and push it to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects **Vite** (`npm run build` → `dist/`) via `vercel.json` and deploys it.
