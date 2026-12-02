import rss from "@astrojs/rss";
import { getPosts } from "../../lib/blog";
import { brand } from "../../lib/site";
import { copy } from "../../lib/copy";
import { pageUrl } from "../../lib/i18n";

export async function GET(context) {
  const posts = await getPosts("en");
  return rss({
    title: brand.name,
    description: copy.en.blog.description,
    site: context.site,
    customData: "<language>en-gb</language>",
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: pageUrl("en", "blog", p.id + "/"),
    })),
  });
}
