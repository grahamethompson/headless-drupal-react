import { FormEvent, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { searchContent, type SearchItem } from "../lib/search";

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const initialQ = params.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function runSearch(q: string) {
    setLoading(true);
    setError(null);

    try {
      const json = await searchContent(q);
      setResults(json.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Search failed");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    runSearch(initialQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setParams(query ? { q: query } : {});
    runSearch(query);
  }

  return (
    <main>
      <h1>Search</h1>

      <form onSubmit={onSubmit}>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search content…"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Searching…</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <ul>
          {results.map((item) => {
            const title = item.attributes.title || "Untitled";
            const summary =
              item.attributes.field_summary ||
              item.attributes.body?.processed ||
              item.attributes.body?.value ||
              "";
            const alias = item.attributes.path?.alias || "#";

            return (
              <li key={`${item.type}-${item.id}`}>
                <h2>
                  <Link to={alias}>{title}</Link>
                </h2>
                {summary && (
                  <div
                    dangerouslySetInnerHTML={{ __html: summary }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
