"use client";

import { useQuery } from "@tanstack/react-query";
import HomeClient from "./HomeClient";
import HomePageSkeleton from "./HomePageSkeleton";

async function fetchHomePageData() {
  const response = await fetch("/api/articles");
  if (!response.ok) {
    throw new Error("Failed to load articles");
  }
  const json = await response.json();
  return json;
}

export default function HomePageQuery() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["home-page-data"],
    queryFn: fetchHomePageData
  });

  if (isLoading) return <HomePageSkeleton />;
  if (isError || !data) return <div className="p-4">Failed to load data.</div>;

  return (
    <HomeClient
      topTabs={data.topTabs}
      popularTabs={data.popularTabs}
      newsCards={data.newsCards}
      popularNews={data.popularNews}
      latestNews={data.latestNews}
    />
  );
}
