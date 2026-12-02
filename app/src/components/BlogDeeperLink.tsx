import { t } from "../i18n";
import { articleForTopic, blogArticleUrl, isNativeApp, openBlogArticle } from "../lib/blogIndex";
import type { Topic } from "../lib/topics";

export function BlogDeeperLink({ topic }: { topic: Topic }) {
  const article = articleForTopic(topic);
  if (!article) return null;
  const url = blogArticleUrl(article.path);
  const label = `${t().blog.readDeeper}: ${article.title}`;
  return (
    <p className="blog-deeper">
      <a
        className="text-link"
        href={url}
        {...(isNativeApp() ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        onClick={(e) => {
          if (isNativeApp()) {
            e.preventDefault();
            openBlogArticle(article.path);
          }
        }}
      >
        {label}
      </a>
    </p>
  );
}
