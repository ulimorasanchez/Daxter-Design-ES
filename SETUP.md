# Daxter Design: Editing the site with TinaCMS

## What the client can edit

Go to `https://YOUR-SITE.com/admin/index.html` and log in. The left menu has:

1. Home page: a list of sections. Drag to change the order, use Add to put in a new one, or remove one.
2. About page: same idea as Home.
3. Support page: title, text under the title, Ko-fi box and the checklist, all in one form.
4. Videos and Stickers: add, remove, reorder and edit.
5. Menu, Videos, Shop and Contact text: the menu names and the other page headings.
6. Social links, footer and contact email.

Every text has an English box and a Spanish box. If the Spanish box is empty, the English text is shown.

When he hits Save, Tina commits the change to GitHub and Vercel rebuilds the site (about 1 minute).

### Shorts (Instagram, TikTok, YouTube Shorts)
Shorts menu > Add > paste the link. That is all.
- Instagram and TikTok links play right on the Videos page.
- YouTube Shorts links get their picture automatically.
- If he adds a Cover picture, the short shows as a picture with a play button that opens the link. Use this if an Instagram embed ever looks cut off or does not load.
- The Shorts area on the Videos page stays hidden until he adds the first one.

### Night mode
Every page has a moon button in the top bar. Visitors tap it to switch between the light and the black night mode, and the site remembers their choice.

### The character on the purple banners
Social links, footer and contact email > Character picture. Use a PNG or WebP with a transparent background so it pops out of the banner. Home and About banners can also use their own picture.

### Section types for Home and About
- Big banner: title, text, two buttons and the character
- Page title: purple banner with a title and text
- Text with a picture next to it (picture left or right, three sizes, optional wiggle)
- Text only
- Picture only (with optional caption)
- Button with a link
- Stickers and videos side by side: small rotating stickers next to the featured video (the default on Home)
- Featured videos (uses videos marked "featured")
- Featured stickers slideshow (uses the Stickers list)

### Moving the featured stickers to the top of Home
Home page > drag the "Sticker slideshow" row above the others > Save.

### Adding a new text box on Home
Home page > Add > Text only > fill in the heading and text > drag it where he wants it > Save.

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

## Files in this version

- New: `content/shorts.json`, `img/daxter-character.webp`, `img/daxter-watermark.png`
- Edited: `css/style.css` (new look and night mode), `js/blocks.js`, `js/content.js`, `js/main.js`, all six HTML pages (night mode script in the head), `content/home.json`, `content/site.json`, `tina/config.ts`, `tina/tina-lock.json`

## Notes

- Changing the contact email: FormSubmit sends a one time confirmation email to the new address. It must be confirmed once.
- The missing `js/shared.js` script tag was removed (that file never existed).
