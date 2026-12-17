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

### Section types for Home and About
- Big banner: title, text, two buttons and a picture
- Page title: centered title and text
- Text with a picture next to it (picture left or right, three sizes, optional wiggle)
- Text only
- Picture only (with optional caption)
- Button with a link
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

- New: `js/blocks.js`, `content/home.json`, `content/about.json`, `content/support.json`
- Edited: `index.html`, `about.html`, `support.html`, `js/content.js`, `js/main.js`, `css/style.css`, `content/text.json`, `content/site.json`, `tina/config.ts`, `tina/tina-lock.json`
- Design, layout and CSS of the existing pages are unchanged. A few CSS classes were added at the end of `css/style.css` for new pictures.

## Notes

- Changing the contact email: FormSubmit sends a one time confirmation email to the new address. It must be confirmed once.
- The missing `js/shared.js` script tag was removed (that file never existed).
