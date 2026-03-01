function readEnv(name: "STRAPI_API_BASE" | "STRAPI_API_TOKEN") {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const API_BASE_URL = readEnv("STRAPI_API_BASE");
const API_TOKEN = readEnv("STRAPI_API_TOKEN");

type ApiRequestOptions = {
  query?: Record<string, string | number | boolean | undefined>;
  revalidate?: number;
};

function buildUrl(path: string, query?: ApiRequestOptions["query"]) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${API_BASE_URL}${normalizedPath}`);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

export async function apiGet<T>(path: string, options: ApiRequestOptions = {}) {
  const response = await fetch(buildUrl(path, options.query), {
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      "Content-Type": "application/json"
    },
    next: options.revalidate ? { revalidate: options.revalidate } : undefined
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}) for ${path}`);
  }

  return (await response.json()) as T;
}
