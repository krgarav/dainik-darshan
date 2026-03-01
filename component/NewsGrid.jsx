import Link from "next/link";

export default function NewsGrid({ news }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {news.map((item, i) => (
        <Link
          key={i}
          href={`/articles/${item.slug}?documentId=${item.documentId}`}
          className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div className="overflow-hidden">
            <img
              src={item.image}
              className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              alt={item.title}
            />
          </div>
          <div className="p-5">
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-700">
              {item.category}
            </span>
            <h3 className="mt-3 text-lg font-semibold leading-snug text-gray-900 group-hover:text-blue-700">
              {item.title}
            </h3>
            <p className="mt-3 text-sm font-medium text-gray-500">Read full article</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
