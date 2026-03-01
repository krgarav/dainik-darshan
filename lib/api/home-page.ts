export type HomePageData = {
  topTabs: string[];
  popularTabs: string[];
  newsCards: Array<{ id: number; documentId: string; title: string; category: string; image: string; slug: string }>;
  popularNews: Array<{ title: string; image: string }>;
  latestNews: string[];
};

export const fallbackHomePageData: HomePageData = {
  topTabs: ["All", "News", "Politics", "Business", "Sports", "Tech"],
  popularTabs: ["All", "Week", "Month"],
  newsCards: [
    {
      id: 1,
      documentId: "fallback-1",
      title: "Clippers better off without Blake Griffin",
      category: "Sports",
      image: "https://via.placeholder.com/400x250",
      slug: "clippers-better-off-without-blake-griffin"
    },
    {
      id: 2,
      documentId: "fallback-2",
      title: "Hackers Can Steal Your Financial Info",
      category: "Tech",
      image: "https://via.placeholder.com/400x250",
      slug: "hackers-can-steal-your-financial-info"
    },
    {
      id: 3,
      documentId: "fallback-3",
      title: "Terrorism concerns get UK tourists",
      category: "Travel",
      image: "https://via.placeholder.com/400x250",
      slug: "terrorism-concerns-get-uk-tourists"
    },
    {
      id: 4,
      documentId: "fallback-4",
      title: "Two Idaho men plead guilty",
      category: "Politics",
      image: "https://via.placeholder.com/400x250",
      slug: "two-idaho-men-plead-guilty"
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
