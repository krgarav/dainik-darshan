import Header from "../../../component/Header";
import { getArticleBySlug } from "../../../lib/api/articles";
import { notFound } from "next/navigation";

export default async function ArticlePage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}) {
  const { slug } = await params;
  const { id } = await searchParams;
  const parsedId = id ? Number.parseInt(id, 10) : undefined;
  const article = await getArticleBySlug(slug, parsedId);

  if (!article) {
    notFound();
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <article className="bg-white rounded shadow overflow-hidden">
          <img src={article.image} alt={article.title} className="w-full h-96 object-cover" />
          <div className="p-6 space-y-4">
            <span className="text-xs bg-yellow-400 px-2 py-1">{article.category}</span>
            <h1 className="text-3xl font-bold">{article.title}</h1>
            {article.htmlBody ? (
              <div
                className="text-gray-700 leading-7 space-y-4"
                dangerouslySetInnerHTML={{ __html: article.htmlBody }}
              />
            ) : (
              <p className="text-gray-700 leading-7">
                {article.description || "No description available for this article."}
              </p>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}
