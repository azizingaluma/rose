# The Rose Edition

## Run
Install Node 20.19 or newer, then `npm install` and `npm run dev`. Production build: `npm run build`.

## Deploy
Netlify or Vercel: import the repository. Build command `npm run build`, output folder `dist`.
On Netlify you can also build locally and drag `dist` onto app.netlify.com/drop.

## Replace content (src/config.ts)
- Photos: put `name.jpg` (about 1400px) and `name-sm.jpg` (600px) in `public/images/gallery/`, then list them in `photos`.
- Career: add entries to `career`, for example `{ title: "...", artist: "...", date: "...", image: "/images/career/x.jpg", video: "https://..." }`.
- Voice greeting: save your recording as `public/audio/birthday.mp3`. Until then the written greeting shows.
- Music, ringtone, paper sound: add files to `public/audio/` and set their paths. Ringtone and paper sounds are synthesised otherwise; there is no music without a file.
- Links: set `links.business` and `links.share`.
- Social preview: replace `public/images/portraits/og.jpg` and put your full domain in the `og:image` tag in `index.html`.

Browsers block sound before a tap, so the ringtone starts on the first touch.
