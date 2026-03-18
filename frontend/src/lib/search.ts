const DRUPAL_BASE_URL =
  import.meta.env.VITE_DRUPAL_BASE_URL || "https://drupal11-headless.ddev.site";

const INDEX_NAME = "index";

export type SearchItem = {
  id: string;
  type: string;
  attributes: {
    title?: string;
    body?: {
      processed?: string;
      value?: string;
    };
    field_summary?: string;
    field_hero_title?: string;
    path?: {
      alias?: string | null;
    };
    created?: string;
  };
};

export type SearchResponse = {
  data: SearchItem[];
  links?: Record<string, unknown>;
  meta?: Record<string, unknown>;
};

export async function searchContent(query: string): Promise<SearchResponse> {
  const url = new URL("/jsonapi/index/"+INDEX_NAME, DRUPAL_BASE_URL);

  if (query.trim()) {
    url.searchParams.set("filter[fulltext]", query.trim());
  }

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/vnd.api+json",
    },
  });

  if (!response.ok) {
    throw new Error(`Search request failed: ${response.status}`);
  }

  return response.json();
}
