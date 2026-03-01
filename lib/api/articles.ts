import "server-only";
import { apiGet } from "./client";
import { type HomePageData } from "./home-page";
import { marked } from "marked";

const STRAPI_ASSET_ORIGIN = "https://orderly-thrill-85dc9c30d9.strapiapp.com";
const FALLBACK_IMAGE = "https://via.placeholder.com/400x250";

type StrapiResponse = {
  data?: unknown[];
};

type UnknownRecord = Record<string, unknown>;
type ArticleCard = {
  id: number;
  documentId: string;
  title: string;
  category: string;
  image: string;
  slug: string;
};
type ArticleDetail = {
  title: string;
  description: string;
  htmlBody: string;
  category: string;
  image: string;
  slug: string;
};

function asRecord(value: unknown): UnknownRecord {
  return value !== null && typeof value === "object" ? (value as UnknownRecord) : {};
}

function toAbsoluteImageUrl(url?: string) {
  if (!url) return FALLBACK_IMAGE;
  if (url.startsWith("http")) return url;
  return `${STRAPI_ASSET_ORIGIN}${url}`;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toRenderableHtml(body: string) {
  const trimmed = body.trim();
  if (!trimmed) return "";

  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(trimmed);
  if (looksLikeHtml) return trimmed;

  return marked.parse(trimmed, { breaks: true, gfm: true }) as string;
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

function normalizeArticle(raw: unknown): ArticleCard {
  const entry = asRecord(raw);
  const article = asRecord(entry.attributes ?? entry);
  const id = typeof entry.id === "number" ? entry.id : 0;
  const documentId = typeof entry.documentId === "string" ? entry.documentId : "";
  const title = article.title ?? article.headline ?? "Untitled";
  const rawSlug = typeof article.slug === "string" ? article.slug : "";
  const categoryValue = asRecord(article.category).name ?? article.category ?? "News";
  const image = pickImage(article);
  const slug = rawSlug.trim() || slugify(String(title));

  return {
    id,
    documentId,
    title: String(title),
    category: String(categoryValue),
    image,
    slug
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
    query: {
      "fields[0]": "title",
      "fields[1]": "slug",
      "fields[2]": "documentId",
      "populate[0]": "cover",
      "populate[1]": "category",
      "sort[0]": "publishedAt:desc",
      "pagination[page]": 1,
      "pagination[pageSize]": 12
    },
    revalidate: 60
  });

  const articles = Array.isArray(response?.data) ? response.data : [];
  return buildHomePageData(articles);
}

function normalizeArticleDetail(raw: unknown): ArticleDetail {
  const entry = asRecord(raw);
  const article = asRecord(entry.attributes ?? entry);
  const title = String(article.title ?? article.headline ?? "Untitled");
  const rawSlug = typeof article.slug === "string" ? article.slug : "";
  const description = String(article.description ?? "");
  const category = String(asRecord(article.category).name ?? article.category ?? "News");
  const image = pickImage(article);
  const blocks = Array.isArray(article.blocks) ? article.blocks : [];
  const htmlBody = blocks
    .map(block => asRecord(block))
    .filter(block => block.__component === "shared.rich-text")
    .map(block => (typeof block.body === "string" ? toRenderableHtml(block.body) : ""))
    .filter(Boolean)
    .join("\n");

  return {
    title,
    description,
    htmlBody,
    category,
    image,
    slug: rawSlug.trim() || slugify(title)
  };
}

export async function getArticleBySlug(
  slug: string,
  documentId?: string,
  legacyId?: number
): Promise<ArticleDetail | null> {
  const detailQueryBase = {
    populate: "*",
    "pagination[page]": 1,
    "pagination[pageSize]": 1
  };

  if (documentId) {
    const byDocumentIdResponse = await apiGet<StrapiResponse>("/articles", {
      query: {
        "filters[documentId][$eq]": documentId,
        ...detailQueryBase
      },
      revalidate: 60
    });

    const byDocumentIdArticles = Array.isArray(byDocumentIdResponse?.data)
      ? byDocumentIdResponse.data
      : [];
    if (byDocumentIdArticles.length > 0) {
      return normalizeArticleDetail(byDocumentIdArticles[0]);
    }
  }

  if (legacyId && Number.isFinite(legacyId) && legacyId > 0) {
    const byIdResponse = await apiGet<StrapiResponse>("/articles", {
      query: {
        "filters[id][$eq]": legacyId,
        ...detailQueryBase
      },
      revalidate: 60
    });

    const byIdArticles = Array.isArray(byIdResponse?.data) ? byIdResponse.data : [];
    if (byIdArticles.length > 0) {
      return normalizeArticleDetail(byIdArticles[0]);
    }
  }

  const bySlugResponse = await apiGet<StrapiResponse>("/articles", {
    query: {
      "filters[slug][$eqi]": slug,
      ...detailQueryBase
    },
    revalidate: 60
  });

  const bySlugArticles = Array.isArray(bySlugResponse?.data) ? bySlugResponse.data : [];
  if (bySlugArticles.length > 0) {
    return normalizeArticleDetail(bySlugArticles[0]);
  }

  const lightweightResponse = await apiGet<StrapiResponse>("/articles", {
    query: {
      "fields[0]": "title",
      "fields[1]": "slug",
      "fields[2]": "documentId",
      "sort[0]": "publishedAt:desc",
      "pagination[page]": 1,
      "pagination[pageSize]": 100
    },
    revalidate: 60
  });

  const lightArticles = Array.isArray(lightweightResponse?.data) ? lightweightResponse.data : [];
  const matched = lightArticles
    .map(normalizeArticle)
    .find(item => item.slug === slug && item.documentId);

  if (matched?.documentId) {
    const byResolvedDocumentId = await apiGet<StrapiResponse>("/articles", {
      query: {
        "filters[documentId][$eq]": matched.documentId,
        ...detailQueryBase
      },
      revalidate: 60
    });

    const resolvedData = Array.isArray(byResolvedDocumentId?.data)
      ? byResolvedDocumentId.data
      : [];
    if (resolvedData.length > 0) {
      return normalizeArticleDetail(resolvedData[0]);
    }
  }

  return null;
}
