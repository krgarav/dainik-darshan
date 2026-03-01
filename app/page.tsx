import Header from "../component/Header";
import HomePageQuery from "../component/HomePageQuery";
import { getGlobalSettings } from "../lib/api/global";

export default async function HomePage() {
  const settings = await getGlobalSettings().catch(() => ({ siteName: "DainikDarshan" }));

  return (
    <div className="bg-gray-100 min-h-screen pt-16">
      <Header siteName={settings.siteName} />

      <HomePageQuery />
    </div>
  );
}
