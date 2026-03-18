import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchArticleBySlug } from "../lib/drupal";
import { ErrorState, Hero, LoadingState, Meta } from "../components/LayoutBits";
import { NotFoundPage } from "./NotFoundPage";

export function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    fetchArticleBySlug(slug)
      .then((item) => {
        if (!mounted) return;
        setArticle(item);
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
  }, [slug]);

  if (status === "loading") {
    return <LoadingState label="Loading article…" />;
  }

  if (status === "error") {
    return <ErrorState error={error} />;
  }

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <main className="stack">
      <Hero eyebrow="Article detail" title={article.title}>
        <Meta created={article.created} alias={article.alias} />
      </Hero>

      <article className="card body" dangerouslySetInnerHTML={{ __html: article.body }} />
    </main>
  );
}
