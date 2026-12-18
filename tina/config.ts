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

  ["videosTitle", "Videos page: Title"],
  ["videosDesc", "Videos page: Description", true],
  ["shortsTitle", "Videos page: Shorts heading"],
  ["shortsDesc", "Videos page: Shorts description", true],

  ["shopTitle", "Shop page: Title"],
  ["shopDesc", "Shop page: Description", true],
  ["shopAll", "Shop page: All stickers heading"],

  ["contactTitle", "Contact page: Title"],
  ["contactDesc", "Contact page: Description", true],
  ["contactNameLabel", "Contact page: Name label"],
  ["contactEmailLabel", "Contact page: Email label"],
  ["contactMessageLabel", "Contact page: Message label"],
  ["contactSendBtn", "Contact page: Send button"],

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

/* ---------- Helpers for page sections ----------
   Every text has an English field and a Spanish field.
   If the Spanish one is empty, the site shows the English text. */
const en = (name: string, label: string, long = false) => ({
  type: "string" as const,
  name,
  label: `${label} (English)`,
  ...(long ? { ui: { component: "textarea" } } : {}),
});
const es = (name: string, label: string, long = false) => ({
  type: "string" as const,
  name: `${name}Es`,
  label: `${label} (Español)`,
  ...(long ? { ui: { component: "textarea" } } : {}),
});
const both = (name: string, label: string, long = false) => [
  en(name, label, long),
  es(name, label, long),
];

const picture = (name = "image", label = "Picture") => ({
  type: "image" as const,
  name,
  label,
});
const pictureAlt = {
  type: "string" as const,
  name: "imageAlt",
  label: "Picture description (for accessibility, optional)",
};

const sizeOptions = [
  { value: "small", label: "Small (icon)" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

/* The sections he can add, remove and drag into any order */
const sectionTemplates = [
  {
    name: "stickersVideos",
    label: "Stickers and videos side by side (rotating)",
    ui: {
      defaultItem: { perView: 6, seconds: 5, videoCount: 1 },
      itemProps: (item: Record<string, any>) => ({
        label: `Stickers + videos: ${item?.stickersHeading || ""}`,
      }),
    },
    fields: [
      ...both("stickersHeading", "Stickers heading"),
      ...both("videosHeading", "Videos heading"),
      { type: "number" as const, name: "perView", label: "How many small stickers to show at once (6 or 8 look best)" },
      { type: "number" as const, name: "seconds", label: "Seconds before the stickers change" },
      { type: "number" as const, name: "videoCount", label: "How many featured videos to show" },
      ...both("stickersMore", "Button under the stickers (leave empty for no button)"),
      ...both("videosMore", "Button under the videos (leave empty for no button)"),
    ],
  },
  {
    name: "hero",
    label: "Big banner (title, text, buttons, picture)",
    ui: {
      itemProps: (item: Record<string, any>) => ({
        label: `Big banner: ${item?.title || ""}`,
      }),
    },
    fields: [
      ...both("title", "Title"),
      ...both("subtitle", "Text under the title", true),
      picture("image", "Character picture on the banner (empty = the site character)"),
      pictureAlt,
      ...both("button1Text", "Button 1 text"),
      { type: "string" as const, name: "button1Link", label: "Button 1 link (example: videos.html or https://...)" },
      ...both("button2Text", "Button 2 text"),
      { type: "string" as const, name: "button2Link", label: "Button 2 link" },
    ],
  },
  {
    name: "pageTitle",
    label: "Page title (centered title and text)",
    ui: {
      itemProps: (item: Record<string, any>) => ({
        label: `Page title: ${item?.title || ""}`,
      }),
    },
    fields: [
      ...both("title", "Title"),
      ...both("subtitle", "Text under the title", true),
      picture("image", "Character picture on the banner (empty = the site character)"),
      pictureAlt,
    ],
  },
  {
    name: "textImage",
    label: "Text with a picture next to it",
    ui: {
      defaultItem: { imageSide: "right", imageSize: "medium", wiggle: false },
      itemProps: (item: Record<string, any>) => ({
        label: `Text + picture: ${item?.heading || ""}`,
      }),
    },
    fields: [
      ...both("heading", "Heading"),
      ...both("text", "Text (leave a blank line between paragraphs)", true),
      picture(),
      pictureAlt,
      {
        type: "string" as const,
        name: "imageSide",
        label: "Where does the picture go?",
        options: [
          { value: "right", label: "Right of the text" },
          { value: "left", label: "Left of the text" },
        ],
      },
      { type: "string" as const, name: "imageSize", label: "Picture size", options: sizeOptions },
      { type: "boolean" as const, name: "wiggle", label: "Gentle wiggle animation on the picture" },
    ],
  },
  {
    name: "text",
    label: "Text only (heading and paragraphs)",
    ui: {
      defaultItem: { align: "left" },
      itemProps: (item: Record<string, any>) => ({
        label: `Text: ${item?.heading || ""}`,
      }),
    },
    fields: [
      ...both("heading", "Heading"),
      ...both("text", "Text (leave a blank line between paragraphs)", true),
      {
        type: "string" as const,
        name: "align",
        label: "Alignment",
        options: [
          { value: "left", label: "Left" },
          { value: "center", label: "Centered" },
        ],
      },
    ],
  },
  {
    name: "image",
    label: "Picture only",
    ui: {
      defaultItem: { size: "large" },
      itemProps: (item: Record<string, any>) => ({
        label: `Picture: ${item?.caption || item?.image || ""}`,
      }),
    },
    fields: [
      picture(),
      pictureAlt,
      ...both("caption", "Caption (optional)"),
      { type: "string" as const, name: "size", label: "Picture size", options: sizeOptions },
    ],
  },
  {
    name: "button",
    label: "Button with a link",
    ui: {
      defaultItem: { style: "primary" },
      itemProps: (item: Record<string, any>) => ({
        label: `Button: ${item?.text || ""}`,
      }),
    },
    fields: [
      ...both("text", "Button text"),
      { type: "string" as const, name: "link", label: "Link (example: shop.html or https://...)" },
      {
        type: "string" as const,
        name: "style",
        label: "Look",
        options: [
          { value: "primary", label: "Solid purple" },
          { value: "ghost", label: "Outline" },
        ],
      },
    ],
  },
  {
    name: "featuredVideos",
    label: "Featured videos (from the Videos list)",
    ui: {
      defaultItem: { count: 1 },
      itemProps: (item: Record<string, any>) => ({
        label: `Featured videos: ${item?.heading || ""}`,
      }),
    },
    fields: [
      ...both("heading", "Heading"),
      { type: "number" as const, name: "count", label: "How many featured videos to show" },
    ],
  },
  {
    name: "featuredStickers",
    label: "Featured stickers slideshow (from the Stickers list)",
    ui: {
      itemProps: (item: Record<string, any>) => ({
        label: `Sticker slideshow: ${item?.heading || ""}`,
      }),
    },
    fields: [...both("heading", "Heading")],
  },
];

const pageCollection = (name: string, label: string) => ({
  name,
  label,
  path: "content",
  format: "json" as const,
  match: { include: name },
  ui: { allowedActions: { create: false, delete: false } },
  fields: [
    {
      type: "object" as const,
      name: "blocks",
      label: "Page sections (drag to change the order, use Add to put in a new one)",
      list: true,
      templates: sectionTemplates,
    },
  ],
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
      mediaRoot: "img",
      publicFolder: ".",
    },
  },

  schema: {
    collections: [
      /* ------------------------ HOME + ABOUT ------------------------ */
      pageCollection("home", "Home page"),
      pageCollection("about", "About page"),

      /* ----------------------- SUPPORT PAGE ----------------------- */
      {
        name: "support",
        label: "Support page",
        path: "content",
        format: "json",
        match: { include: "support" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          ...both("title", "Page title"),
          ...both("subtitle", "Text under the title", true),
          ...both("kofiHeading", "Ko-fi box: Heading"),
          ...both("kofiText", "Ko-fi box: Text", true),
          ...both("kofiButton", "Ko-fi box: Button text"),
          { type: "string", name: "kofiUrl", label: "Ko-fi box: Button link" },
          ...both("checklistHeading", "Checklist: Heading"),
          ...both("fundsIntro", "Checklist: Intro text", true),
          { type: "string", name: "fundsList", label: "Checklist items (English)", list: true },
          { type: "string", name: "fundsListEs", label: "Checklist items (Español)", list: true },
          ...both("fundsClosing", "Checklist: Closing text", true),
        ],
      },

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

      /* ------------------------- SHORTS ------------------------- */
      {
        name: "shorts",
        label: "Shorts (Instagram, TikTok, YouTube Shorts)",
        path: "content",
        format: "json",
        match: { include: "shorts" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "object",
            name: "shorts",
            label: "Shorts (drag to change the order, Add to put in a new one)",
            list: true,
            ui: {
              itemProps: (item: Record<string, any>) => ({
                label: item?.title || item?.url || "New short",
              }),
            },
            fields: [
              {
                type: "string",
                name: "url",
                label: "Link (paste the Instagram, TikTok or YouTube Shorts link)",
              },
              { type: "string", name: "title", label: "Title (optional)" },
              {
                type: "image",
                name: "thumb",
                label: "Cover picture (optional). If you add one, the short shows as a picture with a play button. If empty, Instagram and TikTok play right on the page.",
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
        label: "Menu, Videos, Shop and Contact text",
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
        label: "Social links, footer and contact email",
        path: "content",
        format: "json",
        match: { include: "site" },
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: "image",
            name: "characterImage",
            label: "Character picture on all the purple banners (use a PNG or WebP with a transparent background)",
          },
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
        ],
      },
    ],
  },
});
