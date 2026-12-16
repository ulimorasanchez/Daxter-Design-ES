import { defineConfig } from "tinacms";

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

/* ---------- Site text (both languages) ----------
   [key, label, longText?]  — keys match the ids used in the HTML pages */
const textFields: [string, string, boolean?][] = [
  ["navHome", "Menu: Home"],
  ["navVideos", "Menu: Videos"],
  ["navShop", "Menu: Sticker Shop"],
  ["navAbout", "Menu: About"],
  ["navContact", "Menu: Contact"],
  ["navSupport", "Menu: Support"],

  ["heroTitle", "Home: Main title", true],
  ["heroSub", "Home: Subtitle", true],
  ["watchVideos", "Home: Button (watch videos)"],
  ["visitShop", "Home: Button (visit shop)"],
  ["featuredVideos", "Home: Featured videos heading"],
  ["featuredStickers", "Home: Featured stickers heading"],

  ["videosTitle", "Videos page: Title"],
  ["videosDesc", "Videos page: Description", true],
  ["shortsTitle", "Videos page: Shorts heading"],
  ["shortsDesc", "Videos page: Shorts description", true],

  ["shopTitle", "Shop page: Title"],
  ["shopDesc", "Shop page: Description", true],
  ["shopAll", "Shop page: All stickers heading"],

  ["aboutTitle", "About page: Title"],
  ["aboutBio", "About page: Subtitle", true],
  ["aboutOrigin", "About page: Section heading"],
  ["aboutOriginDesc", "About page: Section text", true],

  ["contactTitle", "Contact page: Title"],
  ["contactDesc", "Contact page: Description", true],
  ["contactNameLabel", "Contact page: Name label"],
  ["contactEmailLabel", "Contact page: Email label"],
  ["contactMessageLabel", "Contact page: Message label"],
  ["contactSendBtn", "Contact page: Send button"],

  ["supportTitle", "Support page: Title"],
  ["supportDesc", "Support page: Description", true],
  ["supportChecklist", "Support page: Checklist heading"],
];

const textObject = (name: string, label: string) => ({
  type: "object" as const,
  name,
  label,
  fields: textFields.map(([key, fieldLabel, long]) => ({
    type: "string" as const,
    name: key,
    label: fieldLabel,
    ...(long ? { ui: { component: "textarea" } } : {}),
  })),
});

export default defineConfig({
  branch,

  // Get these from app.tina.io (see SETUP.md)
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: ".",
  },

  media: {
    tina: {
      mediaRoot: "img/uploads",
      publicFolder: ".",
    },
  },

  schema: {
    collections: [
      /* ------------------------- VIDEOS ------------------------- */
      {
        name: "videos",
        label: "Videos",
        path: "content",
        format: "json",
        match: { include: "videos" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "object",
            name: "videos",
            label: "Videos",
            list: true,
            ui: {
              itemProps: (item: Record<string, any>) => ({
                label: item?.title || "New video",
              }),
            },
            fields: [
              { type: "string", name: "title", label: "Title" },
              {
                type: "string",
                name: "description",
                label: "Short description",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "url",
                label: "Video link (YouTube, TikTok, etc.)",
              },
              {
                type: "image",
                name: "thumb",
                label: "Thumbnail (optional for YouTube, it is picked up automatically)",
              },
              {
                type: "boolean",
                name: "featured",
                label: "Featured (the first featured video shows on the Home page)",
              },
            ],
          },
        ],
      },

      /* ------------------------ STICKERS ------------------------ */
      {
        name: "stickers",
        label: "Stickers",
        path: "content",
        format: "json",
        match: { include: "stickers" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "object",
            name: "stickers",
            label: "Stickers",
            list: true,
            ui: {
              itemProps: (item: Record<string, any>) => ({
                label: item?.name || "New sticker",
              }),
            },
            fields: [
              { type: "string", name: "name", label: "Name" },
              { type: "image", name: "img", label: "Photo" },
              { type: "string", name: "etsy", label: "Etsy link" },
            ],
          },
        ],
      },

      /* ------------------------ PAGE TEXT ------------------------ */
      {
        name: "text",
        label: "Page text",
        path: "content",
        format: "json",
        match: { include: "text" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          textObject("en", "English text"),
          textObject("es", "Texto en español"),
        ],
      },

      /* ------------------- FOOTER, CONTACT, SUPPORT ------------------- */
      {
        name: "site",
        label: "Links, footer and support",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "string",
            name: "contactEmail",
            label: "Contact form email (messages are sent here)",
          },
          {
            type: "object",
            name: "footer",
            label: "Footer",
            fields: [
              {
                type: "object",
                name: "socials",
                label: "Social links",
                list: true,
                ui: {
                  itemProps: (item: Record<string, any>) => ({
                    label: item?.label || "New link",
                  }),
                },
                fields: [
                  {
                    type: "string",
                    name: "platform",
                    label: "Icon",
                    options: [
                      { value: "tiktok", label: "TikTok" },
                      { value: "youtube", label: "YouTube" },
                      { value: "instagram", label: "Instagram" },
                      { value: "etsy", label: "Etsy" },
                    ],
                  },
                  { type: "string", name: "label", label: "Text shown (example: @daxterstudio)" },
                  { type: "string", name: "url", label: "Link" },
                ],
              },
              { type: "string", name: "copyright", label: "Copyright line" },
              { type: "string", name: "tagline", label: "Small message at the bottom" },
            ],
          },
          {
            type: "object",
            name: "support",
            label: "Support page",
            fields: [
              { type: "string", name: "kofiHeading", label: "Ko-fi box: Heading" },
              {
                type: "string",
                name: "kofiText",
                label: "Ko-fi box: Text",
                ui: { component: "textarea" },
              },
              { type: "string", name: "kofiButton", label: "Ko-fi box: Button text" },
              { type: "string", name: "kofiUrl", label: "Ko-fi box: Button link" },
              {
                type: "string",
                name: "fundsIntro",
                label: "Checklist: Intro text",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "fundsList",
                label: "Checklist items",
                list: true,
              },
              {
                type: "string",
                name: "fundsClosing",
                label: "Checklist: Closing text",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },
    ],
  },
});
