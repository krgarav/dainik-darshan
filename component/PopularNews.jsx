"use client";

export default function PopularNews({
  tabs,
  activeTab,
  setActiveTab,
  news
}) {
  return (
    <div className="bg-white shadow rounded p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">Popular News</h3>

        <div className="flex space-x-4 text-sm">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={
                activeTab === tab
                  ? "text-blue-600 font-semibold"
                  : "text-gray-500"
              }
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {news.map((item, i) => (
          <div key={i} className="flex gap-4">
            <img src={item.image} className="w-24 h-20 object-cover" />
            <h4 className="font-semibold text-sm">{item.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
