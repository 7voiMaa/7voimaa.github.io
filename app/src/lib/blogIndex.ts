import { Capacitor } from "@capacitor/core";
import raw from "../data/blog-index.json";
import { publicSite } from "./siteConfig";
import { topicKey, type Topic } from "./topics";

export type BlogArticleRef = {
  lang: string;
  title: string;
  path: string;
  topics: { type: string; id?: string }[];
};

export type BlogIndexFile = {
  siteUrl?: string;
  articles: BlogArticleRef[];
};

const index: BlogIndexFile = {
  siteUrl: (raw as BlogIndexFile).siteUrl,
  articles: Array.isArray((raw as BlogIndexFile).articles) ? (raw as BlogIndexFile).articles : [],
};

export function articleForTopic(topic: Topic, lang = "fi"): BlogArticleRef | null {
  const key = topicKey(topic);
  const matches = index.articles.filter(
    (a) => a.lang === lang && a.topics.some((t) => topicKey({ type: t.type as Topic["type"], id: t.id }) === key),
  );
  return matches[0] ?? null;
}

/** Julkinen osoite blogikirjoitukselle. Selainversiossa suhteellinen samaan sivustoon; APK:ssa konfiguroitu domain. */
export function blogArticleUrl(articlePath: string): string {
  const path = articlePath.startsWith("/") ? articlePath : `/${articlePath}`;
  if (Capacitor.isNativePlatform()) {
    const origin = (index.siteUrl || publicSite.origin).replace(/\/+$/, "");
    const base = publicSite.base.replace(/\/+$/, "");
    return origin + base + path;
  }
  const appBase = import.meta.env.BASE_URL || "/";
  if (appBase === "./" || appBase === "." || appBase === "/") {
    const origin = publicSite.origin.replace(/\/+$/, "");
    const base = publicSite.base.replace(/\/+$/, "");
    return origin + base + path;
  }
  const siteRoot = appBase.replace(/\/sovellus\/?$/, "").replace(/\/+$/, "");
  return siteRoot + path;
}

export function openBlogArticle(articlePath: string): void {
  const url = blogArticleUrl(articlePath);
  if (Capacitor.isNativePlatform()) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }
  window.location.assign(url);
}

export function isNativeApp(): boolean {
  return Capacitor.isNativePlatform();
}
