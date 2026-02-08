"use client";

import { useState } from "react";
import TopTabs from "./TopTabs";
import HeroSection from "./HeroSection";
import NewsGrid from "./NewsGrid";
import PopularNews from "./PopularNews";
import Sidebar from "./Sidebar";

export default function HomeClient({
  topTabs,
  popularTabs,
  newsCards,
  popularNews,
  latestNews
}) {
  const [activeTopTab, setActiveTopTab] = useState("All");
  const [activePopularTab, setActivePopularTab] = useState("All");

  return (
    <>
      <TopTabs
        tabs={topTabs}
        activeTab={activeTopTab}
        setActiveTab={setActiveTopTab}
      />

      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <section className="lg:col-span-3 space-y-6">
          <HeroSection />
          <NewsGrid news={newsCards} />

          <PopularNews
            tabs={popularTabs}
            activeTab={activePopularTab}
            setActiveTab={setActivePopularTab}
            news={popularNews}
          />
        </section>

        <Sidebar latestNews={latestNews} />
      </main>
    </>
  );
}
