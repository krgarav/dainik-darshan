export default function HomePageSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-6 w-16 rounded bg-gray-200" />
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <section className="lg:col-span-3 space-y-6">
          <div className="rounded overflow-hidden bg-white shadow">
            <div className="h-96 w-full bg-gray-300" />
            <div className="p-6 space-y-3">
              <div className="h-5 w-24 bg-gray-200 rounded" />
              <div className="h-7 w-3/4 bg-gray-200 rounded" />
              <div className="h-5 w-1/2 bg-gray-200 rounded" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded shadow overflow-hidden">
                <div className="h-48 w-full bg-gray-300" />
                <div className="p-4 space-y-3">
                  <div className="h-4 w-20 bg-gray-200 rounded" />
                  <div className="h-5 w-4/5 bg-gray-200 rounded" />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white shadow rounded p-4">
            <div className="flex justify-between items-center mb-4">
              <div className="h-6 w-40 bg-gray-200 rounded" />
              <div className="flex gap-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-5 w-12 bg-gray-200 rounded" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-24 h-20 bg-gray-300 rounded" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-full bg-gray-200 rounded" />
                    <div className="h-4 w-3/4 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="bg-white p-4 shadow rounded space-y-3">
            <div className="h-6 w-24 bg-gray-200 rounded" />
            <div className="flex gap-3">
              <div className="h-9 w-12 rounded bg-gray-300" />
              <div className="h-9 w-12 rounded bg-gray-300" />
              <div className="h-9 w-12 rounded bg-gray-300" />
            </div>
          </div>

          <div className="bg-white p-4 shadow rounded space-y-4">
            <div className="h-6 w-28 bg-gray-200 rounded" />
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-4 w-full bg-gray-200 rounded" />
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}

