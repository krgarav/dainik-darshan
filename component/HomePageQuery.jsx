"use client";

import { useQuery } from "@tanstack/react-query";
import HomeClient from "./HomeClient";

async function fetchHomePageData() {
  const response = await fetch("/api/articles");
  if (!response.ok) {
    throw new Error("Failed to load articles");
  }
  console.log(response.json());
  return response.json();
}

export default function HomePageQuery() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["home-page-data"],
    queryFn: fetchHomePageData
  });

  if (isLoading) return null;
  if (isError || !data) return null;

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
