type HeaderProps = {
  siteName?: string;
};

export default function Header({ siteName = "DainikDarshan" }: HeaderProps) {
  const [first, ...rest] = siteName.trim().split(" ");
  const suffix = rest.join(" ");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          {first}
          {suffix ? <span className="text-blue-600"> {suffix}</span> : null}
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
