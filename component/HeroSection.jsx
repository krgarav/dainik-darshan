export default function HeroSection() {
  return (
    <div className="relative bg-black rounded overflow-hidden">
      <img
        src="https://via.placeholder.com/900x450"
        className="w-full h-96 object-cover opacity-70"
        alt=""
      />
      <div className="absolute bottom-6 left-6 text-white max-w-lg">
        <span className="bg-blue-600 text-xs px-2 py-1">Politics</span>
        <h2 className="text-3xl font-bold mt-3">
          If Obama Had Governed Like This in 2009
        </h2>
      </div>
    </div>
  );
}
