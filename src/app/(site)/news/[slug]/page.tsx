import type { Metadata } from "next";
import { cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import ArticleView from "@/components/sections/news/ArticleView";
import { getPublishedArticle, getPublishedArticles } from "@/lib/public/news";

type Props = { params: Promise<{ slug: string }> };

// Stands in when no article can be listed at build time. It renders a
// "not found" page without calling the API.
const PLACEHOLDER = "__none__";

// Pages for the articles that exist at build time. Articles published later are
// built the first time someone opens them. Cache Components needs at least one
// entry here, so a placeholder is used when nothing is published yet or when
// the API cannot be reached during the build.
export async function generateStaticParams() {
  try {
    const articles = await getPublishedArticles();
    if (articles.length > 0) {
      return articles.map((article) => ({ slug: article.slug }));
    }
  } catch {
    // The API was not reachable. Those pages are built on first visit instead.
  }
  return [{ slug: PLACEHOLDER }];
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  "use cache";
  cacheTag("news");

  const { slug } = await props.params;
  if (slug === PLACEHOLDER) return { title: "Article not found" };
  const article = await getPublishedArticle(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage(props: Props) {
  const { slug } = await props.params;
  if (slug === PLACEHOLDER) notFound();

  const [article, all] = await Promise.all([
    getPublishedArticle(slug),
    getPublishedArticles(),
  ]);
  if (!article) notFound();

  // Articles are listed newest first.
  const index = all.findIndex((item) => item.slug === slug);
  const previous = index >= 0 ? all[index + 1] : undefined;
  const next = index > 0 ? all[index - 1] : undefined;
  const related = all.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <ArticleView
      article={article}
      previous={previous}
      next={next}
      related={related}
    />
  );
}
