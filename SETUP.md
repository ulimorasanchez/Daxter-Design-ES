# Daxter Design: Editing the site with TinaCMS

## What the client can edit

Go to `https://YOUR-SITE.com/admin/index.html` and log in. There are four sections:

1. Videos: add, remove, reorder and edit videos (title, description, link, thumbnail, featured).
2. Stickers: add, remove, reorder and edit stickers (name, photo, Etsy link).
3. Page text: every heading, button and paragraph, in English and Spanish.
4. Links, footer and support: social links, contact form email, copyright line, Ko-fi box and the support checklist.

When he hits Save, Tina commits the change to GitHub and Vercel rebuilds the site (about 1 minute).

### Adding a video
Videos > open the list > Add. Paste the YouTube link. If the thumbnail is left empty, the YouTube thumbnail is used automatically.

### Adding a sticker
Stickers > Add. Upload a photo and paste the Etsy link.

## One time setup (developer)

1. Push this project to the GitHub repo (see "Files changed" below).
2. Create a free account at https://app.tina.io and click "New project". Connect the GitHub repo and pick the `main` branch.
3. In the Tina Cloud project, copy the Client ID and create a Read Only Token (Tokens tab).
4. In Tina Cloud, go to Configuration > Site URLs and add the live site URL (and `http://localhost:3000` for local testing).
5. In Vercel > Project Settings > Environment Variables add:
   - `NEXT_PUBLIC_TINA_CLIENT_ID` = the Client ID
   - `TINA_TOKEN` = the Read Only Token
6. Vercel reads the build settings from `vercel.json` (build command `npm run build`, output folder `dist`). Redeploy.
7. In Tina Cloud > Users, invite the client by email so he can log in at `/admin/index.html`.

## Running locally

```
npm install
cp .env.example .env     # then fill in the two values
npm run dev              # site at http://localhost:3000, admin at http://localhost:3000/admin/index.html
```

## Files changed

- Added: `content/` (videos.json, stickers.json, text.json, site.json), `js/content.js`, `tina/config.ts`, `tina/tina-lock.json`, `package.json`, `package-lock.json`, `vercel.json`, `scripts/build.js`, `.gitignore`, `.env.example`
- Replaced: `js/data.js` and `js/lang.js` (their content now lives in `content/`). Delete both from the repo.
- Edited: all six HTML pages (they read from `content/` now), `js/main.js`, `js/footer.js`
- Design, layout and CSS are untouched.

## Notes

- Changing the contact email: FormSubmit sends a one time confirmation email to the new address. It must be confirmed once.
- The Support page text (Ko-fi box and checklist) is single language, same as before. Everything under "Page text" has English and Spanish.
- The missing `js/shared.js` script tag was removed (that file never existed).
