import { useEffect, useState } from "react";
import { DRUPAL_BASE_URL, fetchArticles, fetchPageByAlias, fetchPages } from "../lib/drupal";
import { ArticleCard, EmptyState, ErrorState, Hero, LoadingState, PageCard } from "../components/LayoutBits";

export function HomePage() {
  const [page, setPage] = useState(null);
  const [pages, setPages] = useState([]);
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    Promise.all([fetchPageByAlias("/"), fetchPages(), fetchArticles()])
      .then(([homePage, pageItems, articleItems]) => {
        if (!mounted) return;
        setPage(homePage);
        setPages(pageItems.filter((item) => item.alias !== "/"));
        setArticles(articleItems.slice(0, 3));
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
        eyebrow="React Router variant"
        title={page?.heroTitle || "Drupal-backed homepage"}
        text="A Vite frontend reading Drupal Page and Article nodes over JSON:API."
      >
        <div className="endpoint">
          <span>Drupal base URL</span>
          <code>{DRUPAL_BASE_URL}</code>
        </div>
      </Hero>

      {status === "loading" ? <LoadingState label="Loading homepage…" /> : null}
      {status === "error" ? <ErrorState error={error} /> : null}

      {status === "ready" ? (
        <>
          {page ? <section className="card body" dangerouslySetInnerHTML={{ __html: page.body }} /> : null}

          <section className="section">
            <h2>Pages</h2>
            <div className="grid">
              {pages.length ? pages.map((item) => <PageCard key={item.id} page={item} />) : <EmptyState>No pages found.</EmptyState>}
            </div>
          </section>

          <section className="section">
            <h2>Latest articles</h2>
            <div className="grid">
              {articles.length ? articles.map((item) => <ArticleCard key={item.id} article={item} />) : <EmptyState>No articles found.</EmptyState>}
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
