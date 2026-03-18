import { useEffect, useState } from "react";
import { fetchArticles } from "../lib/drupal";
import { ArticleCard, ErrorState, Hero, LoadingState } from "../components/LayoutBits";

export function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    fetchArticles()
      .then((items) => {
        if (!mounted) return;
        setArticles(items);
        setStatus("ready");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main className="stack">
      <Hero
        eyebrow="Article listing"
        title="Latest articles"
        text="Article detail pages are routed client-side with React Router."
      />

      {status === "loading" ? <LoadingState label="Loading articles…" /> : null}
      {status === "error" ? <ErrorState error={error} /> : null}

      {status === "ready" ? (
        <section className="grid">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </section>
      ) : null}
    </main>
  );
}
