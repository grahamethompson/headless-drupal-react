import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { fetchPageByAlias } from "../lib/drupal";
import { ErrorState, Hero, LoadingState } from "../components/LayoutBits";
import { NotFoundPage } from "./NotFoundPage";

export function PageByAliasPage() {
  const { alias } = useParams();
  const location = useLocation();
  const [page, setPage] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  console.log("Alias param:", alias);
  useEffect(() => {
    let mounted = true;

    fetchPageByAlias(location.pathname)
      .then((item) => {
        if (!mounted) return;
        setPage(item);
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
  }, [location.pathname]);

  if (status === "loading") {
    return <LoadingState label="Loading page…" />;
  }

  if (status === "error") {
    return <ErrorState error={error} />;
  }

  if (!page) {
    return <NotFoundPage />;
  }

  return (
    <main className="stack">
      <Hero eyebrow="Page route" title={page.heroTitle || page.title} text={page.summary ? page.summary.replace(/<[^>]+>/g, "") : ""} />
      <article className="card body" dangerouslySetInnerHTML={{ __html: page.body }} />
    </main>
  );
}
