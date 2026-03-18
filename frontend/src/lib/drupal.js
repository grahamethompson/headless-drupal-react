const getDefaultDrupalBaseUrl = () => {
  if (import.meta.env.VITE_DRUPAL_BASE_URL) {
    return import.meta.env.VITE_DRUPAL_BASE_URL;
  }

  if (typeof window !== "undefined") {
    return window.location.origin.replace(":5173", "");
  }

  return "https://drupal11-headless.ddev.site";
};

export const DRUPAL_BASE_URL = getDefaultDrupalBaseUrl();

export async function fetchArticles() {
  const url = new URL("/jsonapi/node/article", DRUPAL_BASE_URL);
  url.searchParams.set("sort", "-created");
  url.searchParams.set("page[limit]", "10");
  url.searchParams.set("fields[node--article]", "title,body,created");

  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.api+json",
    },
  });

  if (!response.ok) {
    throw new Error(`Drupal request failed: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  return (json.data || []).map((item) => ({
    id: item.id,
    title: item.attributes.title,
    body: item.attributes.body?.processed || "",
    created: item.attributes.created,
  }));
}
