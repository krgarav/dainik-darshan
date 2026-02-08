"use client";

export default function Header() {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Dainik<span className="text-blue-600">Darshan</span>
        </h1>

        <input
          type="text"
          placeholder="Search news..."
          className="hidden md:block border px-4 py-2 text-sm w-64"
        />
      </div>
    </header>
  );
}
