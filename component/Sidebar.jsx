export default function Sidebar({ latestNews }) {
  return (
    <aside className="space-y-6">

      <div className="bg-white p-4 shadow rounded">
        <h4 className="font-bold mb-2">Follow Us</h4>
        <div className="flex space-x-3 text-sm">
          <span className="px-3 py-2 bg-blue-600 text-white rounded">FB</span>
          <span className="px-3 py-2 bg-sky-400 text-white rounded">TW</span>
          <span className="px-3 py-2 bg-red-500 text-white rounded">YT</span>
        </div>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h4 className="font-bold mb-3">Latest News</h4>
        <ul className="space-y-3 text-sm">
          {latestNews.map((news, i) => (
            <li key={i} className="border-b pb-2">
              {news}
            </li>
          ))}
        </ul>
      </div>

    </aside>
  );
}
