export type HomePageData = {
  topTabs: string[];
  popularTabs: string[];
  newsCards: Array<{ title: string; category: string; image: string }>;
  popularNews: Array<{ title: string; image: string }>;
  latestNews: string[];
};

export const fallbackHomePageData: HomePageData = {
  topTabs: ["All", "News", "Politics", "Business", "Sports", "Tech"],
  popularTabs: ["All", "Week", "Month"],
  newsCards: [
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
  ],
  popularNews: [
    {
      title: "Iran nuclear deal makes country richer",
      image: "https://via.placeholder.com/150x100"
    },
    {
      title: "Among refugees, Berlin accepted IS terrorists",
      image: "https://via.placeholder.com/150x100"
    }
  ],
  latestNews: [
    "Bradley Cooper's twin causes opening stir",
    "Healthcare law closes signup period",
    "LA flight emergency landing",
    "Clinton loves proposal"
  ]
};

