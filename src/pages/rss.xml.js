import rss from "@astrojs/rss";
import { getPosts } from "../lib/blog";
import { brand } from "../lib/site";
import { copy } from "../lib/copy";
import { pageUrl } from "../lib/i18n";

export async function GET(context) {
  const posts = await getPosts("fi");
  return rss({
    title: brand.name,
    description: copy.fi.blog.description,
    site: context.site,
    customData: "<language>fi-fi</language>",
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: pageUrl("fi", "blog", p.id + "/"),
    })),
  });
}
