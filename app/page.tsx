import Header from "../component/Header";
import HomePageQuery from "../component/HomePageQuery";

export default function HomePage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <HomePageQuery />
    </div>
  );
}
