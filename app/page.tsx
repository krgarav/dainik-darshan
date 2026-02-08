import Header from "../component/Header";
import HomeClient from "../component/HomeClient";

export default function HomePage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />

      <HomeClient
        topTabs={topTabs}
        popularTabs={popularTabs}
        newsCards={newsCards}
        popularNews={popularNews}
        latestNews={latestNews}
      />
    </div>
  );
}

/* -------- DATA (SERVER SAFE) -------- */

const topTabs = ["All", "News", "Politics", "Business", "Sports", "Tech"];

const popularTabs = ["All", "Week", "Month"];

const newsCards = [
  {
    title: "Clippers better off without Blake Griffin",
    category: "Sports",
    image: "https://via.placeholder.com/400x250"
  },
  {
    title: "Hackers Can Steal Your Financial Info",
    category: "Tech",
    image: "https://via.placeholder.com/400x250"
  },
  {
    title: "Terrorism concerns get UK tourists",
    category: "Travel",
    image: "https://via.placeholder.com/400x250"
  },
  {
    title: "Two Idaho men plead guilty",
    category: "Politics",
    image: "https://via.placeholder.com/400x250"
  }
];

const popularNews = [
  {
    title: "Iran nuclear deal makes country richer",
    image: "https://via.placeholder.com/150x100"
  },
  {
    title: "Among refugees, Berlin accepted IS terrorists",
    image: "https://via.placeholder.com/150x100"
  }
];

const latestNews = [
  "Bradley Cooper's twin causes opening stir",
  "Healthcare law closes signup period",
  "LA flight emergency landing",
  "Clinton loves proposal"
];
