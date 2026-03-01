import Link from "next/link";

export default function NewsGrid({ news }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {news.map((item, i) => (
        <Link
          key={i}
          href={`/articles/${item.slug}?id=${item.id}`}
          className="bg-white rounded shadow overflow-hidden block hover:shadow-md transition-shadow"
        >
          <img src={item.image} className="h-48 w-full object-cover" alt={item.title} />
          <div className="p-4">
            <span className="text-xs bg-yellow-400 px-2 py-1">
              {item.category}
            </span>
            <h3 className="font-semibold mt-2">{item.title}</h3>
          </div>
        </Link>
      ))}
    </div>
  );
}
