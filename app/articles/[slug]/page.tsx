import Header from "../../../component/Header";
import { getArticleBySlug } from "../../../lib/api/articles";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getGlobalSettings } from "../../../lib/api/global";

export default async function ArticlePage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string; documentId?: string }>;
}) {
  const { slug } = await params;
  const { id, documentId } = await searchParams;
  const parsedId = id ? Number.parseInt(id, 10) : undefined;
  const [article, settings] = await Promise.all([
    getArticleBySlug(slug, documentId, parsedId),
    getGlobalSettings().catch(() => ({ siteName: "DainikDarshan" }))
  ]);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-gray-100 min-h-screen pt-16">
      <Header siteName={settings.siteName} />
      <main className="max-w-5xl mx-auto px-4 py-8 md:py-10">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          >
            Back to home
          </Link>
        </div>

        <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="relative">
            <img src={article.image} alt={article.title} className="h-[280px] w-full object-cover md:h-[420px]" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent" />
          </div>

          <div className="p-6 md:p-10">
            <div className="mb-5 flex items-center gap-3">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
                {article.category}
              </span>
              <span className="text-xs font-medium text-gray-400">Article</span>
            </div>

            <h1 className="text-2xl font-bold leading-tight text-gray-900 md:text-4xl">
              {article.title}
            </h1>

            <div className="mt-8 h-px w-full bg-gray-200" />

            {article.htmlBody ? (
              <div
                className="article-content mt-8 space-y-5 text-[17px] leading-8 text-gray-700"
                dangerouslySetInnerHTML={{ __html: article.htmlBody }}
              />
            ) : (
              <p className="mt-8 text-[17px] leading-8 text-gray-700">
                {article.description || "No description available for this article."}
              </p>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
