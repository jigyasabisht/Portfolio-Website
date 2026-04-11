import type { APIRoute } from "astro";
import { productionHomeUrl } from "../site";

export const GET: APIRoute = () => {
  const base = productionHomeUrl().replace(/\/$/, "");
  const body = `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
