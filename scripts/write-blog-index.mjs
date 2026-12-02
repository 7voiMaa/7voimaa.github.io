// Tuottaa artikkelikartan sovellukselle: aihe -> kirjoituksen polku ja otsikko.
// Luonnokset mukaan vain kun SHOW_DRAFTS=1. Käyttö:
//   node scripts/write-blog-index.mjs [kohdetiedosto]
//   node scripts/write-blog-index.mjs --check-production
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse as parseYaml } from "yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDir = path.join(root, "src", "content", "blog");
const SHOW_DRAFTS = process.env.SHOW_DRAFTS === "1";

const { normalizeTopic } = await import(pathToFileURL(path.join(root, "src/lib/topics.ts")).href);

function slugFromName(file) {
  return file.replace(/\.(md|mdx)$/i, "");
}

function loadPosts() {
  const files = readdirSync(blogDir).filter((f) => /\.(md|mdx)$/i.test(f));
  const posts = [];
  for (const file of files) {
    const raw = readFileSync(path.join(blogDir, file), "utf8");
    if (!raw.startsWith("---")) continue;
    const end = raw.indexOf("\n---", 3);
    if (end === -1) continue;
    const data = parseYaml(raw.slice(3, end)) ?? {};
    const draft = data.draft === true;
    if (draft && !SHOW_DRAFTS) continue;
    const lang = data.lang === "en" ? "en" : "fi";
    const topics = [];
    for (const row of data.topics ?? []) {
      const topic = normalizeTopic(row);
      if (topic) topics.push(topic);
    }
    const slug = slugFromName(file);
    const articlePath = lang === "en" ? `/en/blog/${slug}/` : `/blogi/${slug}/`;
    posts.push({
      lang,
      title: String(data.title ?? slug),
      path: articlePath,
      slug,
      draft,
      pubDate: data.pubDate ? new Date(data.pubDate).valueOf() : 0,
      topics,
    });
  }
  posts.sort((a, b) => b.pubDate - a.pubDate);
  return posts;
}

function buildIndex(posts) {
  return {
    siteUrl: (process.env.APK_SITE_ORIGIN || "https://7voimaa.github.io").replace(/\/+$/, ""),
    articles: posts.map(({ lang, title, path, topics }) => ({ lang, title, path, topics })),
  };
}

const posts = loadPosts();
const index = buildIndex(posts);

if (process.argv.includes("--check-production")) {
  if (SHOW_DRAFTS) {
    console.error("Käytä --check-production ilman SHOW_DRAFTS=1.");
    process.exit(1);
  }
  const leaked = posts.filter((p) => p.draft);
  if (leaked.length) {
    console.error("Luonnokset vuodattivat tuotantokarttaan:\n" + leaked.map((p) => p.slug).join("\n"));
    process.exit(1);
  }
  console.log(`Tuotantokartta kunnossa: ${index.articles.length} julkaistua kirjoitusta, ei luonnoksia.`);
  process.exit(0);
}

const outArg = process.argv.slice(2).find((a) => !a.startsWith("-"));
const out = outArg || path.join(root, "app", "src", "data", "blog-index.json");
mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(index, null, 2) + "\n");
console.log(`Kirjoitettu ${index.articles.length} artikkelia → ${out}${SHOW_DRAFTS ? " (luonnokset mukana)" : ""}`);
if (!existsSync(out)) process.exit(1);
