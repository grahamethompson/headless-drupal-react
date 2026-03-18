import { useEffect, useState } from "react";
import { DRUPAL_BASE_URL, fetchArticles } from "./lib/drupal";

function ArticleCard({ article }) {
  return (
    <article className="card">
      <h2>{article.title}</h2>
      <p className="meta">
        {new Date(article.created).toLocaleString()}
      </p>
      <div
        className="body"
        dangerouslySetInnerHTML={{ __html: article.body }}
      />
    </article>
  );
}

export default function App() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    fetchArticles()
      .then((data) => {
        if (!active) return;
        setArticles(data);
        setStatus("ready");
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="layout">
      <header className="hero">
        <p className="eyebrow">Drupal 11 + React + DDEV</p>
        <h1>Headless starter</h1>
        <p className="lede">
          This React app fetches published <code>Article</code> content from
          Drupal&apos;s core JSON:API endpoint.
        </p>
        <div className="endpoint">
          <span>Drupal base URL</span>
          <code>{DRUPAL_BASE_URL}</code>
        </div>
      </header>

      {status === "loading" && (
        <section className="panel">
          <p>Loading content from Drupal…</p>
        </section>
      )}

      {status === "error" && (
        <section className="panel error">
          <h2>Could not load content</h2>
          <p>{error}</p>
          <p>
            Make sure Drupal is installed, JSON:API is enabled, and demo content
            has been seeded with <code>ddev setup</code>.
          </p>
        </section>
      )}

      {status === "ready" && (
        <section className="grid">
          {articles.length > 0 ? (
            articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))
          ) : (
            <section className="panel">
              <p>No articles found yet. Create some in Drupal and refresh.</p>
            </section>
          )}
        </section>
      )}
    </main>
  );
}
