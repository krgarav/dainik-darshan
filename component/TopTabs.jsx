"use client";

export default function TopTabs({ tabs, activeTab, setActiveTab }) {
  return (
    <div className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-4 flex space-x-6 text-sm font-medium py-2">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 ${
              activeTab === tab
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-600 hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
