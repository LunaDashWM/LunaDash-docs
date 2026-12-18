// Generated for the deployment's own address (SITE_URL + BASE_PATH).
import type { APIRoute } from "astro";
import { docsNav, mainNav } from "../lib/site";

const pages = [...new Set([...mainNav, ...docsNav.flatMap((group) => group.links)].map((link) => link.path))];

export const GET: APIRoute = ({ site }) => {
  const root = new URL(import.meta.env.BASE_URL.replace(/\/?$/, "/"), site);
  const urls = pages.map((page) => `  <url><loc>${new URL(page, root)}</loc></url>`).join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
