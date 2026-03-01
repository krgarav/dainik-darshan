import "server-only";
import { apiGet } from "./client";

type UnknownRecord = Record<string, unknown>;

type GlobalSettings = {
  siteName: string;
  metaTitle: string;
  metaDescription: string;
  faviconUrl?: string;
};

type StrapiSingleResponse = {
  data?: unknown;
};

function asRecord(value: unknown): UnknownRecord {
  return value !== null && typeof value === "object" ? (value as UnknownRecord) : {};
}

const fallbackSettings: GlobalSettings = {
  siteName: "DainikDarshan",
  metaTitle: "DainikDarshan",
  metaDescription: "Latest news and updates."
};

function toAbsoluteUrl(url: string) {
  if (url.startsWith("http")) return url;

  const apiBase = process.env.STRAPI_API_BASE;
  if (!apiBase) return url;

  try {
    const origin = new URL(apiBase).origin;
    return `${origin}${url}`;
  } catch {
    return url;
  }
}

function extractMediaUrl(value: unknown): string | undefined {
  const media = asRecord(value);
  const dataRecord = asRecord(media.data);
  const attributes = asRecord(dataRecord.attributes);
  const source =
    Object.keys(attributes).length > 0
      ? attributes
      : Object.keys(dataRecord).length > 0
      ? dataRecord
      : media;

  const formats = asRecord(source.formats);
  const favicon = asRecord(formats.xsmall);
  const thumbnail = asRecord(formats.thumbnail);
  const small = asRecord(formats.small);
  const direct = source.url ?? small.url ?? thumbnail.url ?? favicon.url;

  return typeof direct === "string" ? toAbsoluteUrl(direct) : undefined;
}

export async function getGlobalSettings(): Promise<GlobalSettings> {
  const response = await apiGet<StrapiSingleResponse>("/global", {
    query: { populate: "*" },
    revalidate: 300
  });

  const entry = asRecord(response?.data);
  const data = asRecord(entry.attributes ?? entry);
  const seo = asRecord(data.seo);

  const siteName = String(data.siteName ?? data.site_name ?? data.title ?? fallbackSettings.siteName);
  const metaTitle = String(seo.metaTitle ?? data.metaTitle ?? siteName ?? fallbackSettings.metaTitle);
  const metaDescription = String(
    seo.metaDescription ?? data.metaDescription ?? data.description ?? fallbackSettings.metaDescription
  );
  const faviconUrl =
    extractMediaUrl(data.favicon) ??
    extractMediaUrl(data.siteFavicon) ??
    extractMediaUrl(seo.favicon) ??
    extractMediaUrl(seo.metaImage);

  return {
    siteName,
    metaTitle,
    metaDescription,
    faviconUrl
  };
}
