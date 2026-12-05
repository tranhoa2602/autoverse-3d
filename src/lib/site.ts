// Public origin for absolute links (sitemap, OG images). Set APP_URL in production.
export const SITE_URL = (process.env.APP_URL?.trim() || "http://localhost:3000").replace(/\/$/, "");
