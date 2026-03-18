const DEFAULT_BASE = "https://drupal11-headless-react.ddev.site";

function getDrupalBaseUrl() {
  if (import.meta.env.VITE_DRUPAL_BASE_URL) {
    return import.meta.env.VITE_DRUPAL_BASE_URL;
  }

  if (typeof window !== "undefined") {
    return window.location.origin.replace(":5173", "");
  }

  return DEFAULT_BASE;
}

export const DRUPAL_BASE_URL = getDrupalBaseUrl();

async function requestJson(path, params = {}) {
  const url = new URL(path, DRUPAL_BASE_URL);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.api+json",
    },
  });

  if (!response.ok) {
    throw new Error(`Drupal request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

function normalizePage(item) {
  return {
    id: item.id,
    title: item.attributes.title,
    heroTitle: item.attributes.field_hero_title || item.attributes.title,
    summary: item.attributes.field_summary?.processed || item.attributes.field_summary?.value || "",
    body: item.attributes.body?.processed || "",
    created: item.attributes.created,
    alias: item.attributes.path?.alias || "/",
  };
}

function normalizeArticle(item) {
  return {
    id: item.id,
    title: item.attributes.title,
    body: item.attributes.body?.processed || "",
    created: item.attributes.created,
    alias: item.attributes.path?.alias || "",
  };
}

export async function fetchPages() {
  const json = await requestJson("/jsonapi/node/page", {
    sort: "title",
    "page[limit]": "50",
    "fields[node--page]": "title,body,created,path,field_summary,field_hero_title",
  });

  return (json.data || []).map(normalizePage);
}

export async function fetchPageByAlias(alias) {
  const pages = await fetchPages();
  return pages.find((page) => page.alias === alias) || null;
}

export async function fetchArticles() {
  const json = await requestJson("/jsonapi/node/article", {
    sort: "-created",
    "page[limit]": "50",
    "fields[node--article]": "title,body,created,path",
  });

  return (json.data || []).map(normalizeArticle);
}

export async function fetchArticleBySlug(slug) {
  const alias = `/articles/${slug}`;
  const articles = await fetchArticles();
  return articles.find((article) => article.alias === alias) || null;
}
