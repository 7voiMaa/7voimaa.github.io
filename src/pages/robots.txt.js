import { absUrl } from "../lib/seo";
import { url } from "../lib/url";

export function GET() {
  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${absUrl(url("sitemap.xml"))}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
