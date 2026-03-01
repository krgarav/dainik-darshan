import "server-only";
import { apiGet } from "./client";
import { type HomePageData } from "./home-page";

const STRAPI_ASSET_ORIGIN = "https://orderly-thrill-85dc9c30d9.strapiapp.com";
const FALLBACK_IMAGE = "https://via.placeholder.com/400x250";

type StrapiResponse = {
  data?: unknown[];
};

type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown): UnknownRecord {
  return value !== null && typeof value === "object" ? (value as UnknownRecord) : {};
}

function toAbsoluteImageUrl(url?: string) {
  if (!url) return FALLBACK_IMAGE;
  if (url.startsWith("http")) return url;
  return `${STRAPI_ASSET_ORIGIN}${url}`;
}

function pickImage(rawArticle: UnknownRecord) {
  const imageField =
    rawArticle.image ?? rawArticle.thumbnail ?? rawArticle.cover ?? {};
  const imageRecord = asRecord(imageField);
  const dataRecord = asRecord(imageRecord.data);
  const attributesRecord = asRecord(dataRecord.attributes);
  const media =
    Object.keys(attributesRecord).length > 0
      ? attributesRecord
      : Object.keys(dataRecord).length > 0
      ? dataRecord
      : imageRecord;
  const formats = asRecord(media.formats);
  const medium = asRecord(formats.medium);
  const small = asRecord(formats.small);
  const thumbnail = asRecord(formats.thumbnail);
  const urlValue = medium.url ?? small.url ?? thumbnail.url ?? media.url;
  const url = typeof urlValue === "string" ? urlValue : undefined;

  return toAbsoluteImageUrl(url);
}

function normalizeArticle(raw: unknown) {
  const entry = asRecord(raw);
  const article = asRecord(entry.attributes ?? entry);
  const title = article.title ?? article.headline ?? "Untitled";
  const categoryValue = asRecord(article.category).name ?? article.category ?? "News";
  const image = pickImage(article);

  return {
    title: String(title),
    category: String(categoryValue),
    image
  };
}

function buildHomePageData(rawArticles: unknown[]): HomePageData {
  const normalized = rawArticles.map(normalizeArticle).filter(item => item.title);
  const uniqueCategories = [...new Set(normalized.map(item => item.category))].slice(0, 8);

  const newsCards = normalized.slice(0, 8);
  const popularNews = normalized.slice(0, 4).map(item => ({
    title: item.title,
    image: item.image
  }));
  const latestNews = normalized.slice(0, 6).map(item => item.title);

  return {
    topTabs: ["All", ...uniqueCategories],
    popularTabs: ["All", "Week", "Month"],
    newsCards,
    popularNews,
    latestNews
  };
}

export async function getHomePageData(): Promise<HomePageData> {
  const response = await apiGet<StrapiResponse>("/articles", {
    query: { populate: "*" },
    revalidate: 60
  });

  const articles = Array.isArray(response?.data) ? response.data : [];
  return buildHomePageData(articles);
}
