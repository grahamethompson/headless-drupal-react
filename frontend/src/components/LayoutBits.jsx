import { Link } from "react-router-dom";

export function Hero({ eyebrow, title, text, children }) {
  return (
    <section className="hero card">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {text ? <p className="lede">{text}</p> : null}
      {children}
    </section>
  );
}

export function Meta({ created, alias }) {
  return (
    <p className="meta">
      {created ? new Date(created).toLocaleDateString() : null}
      {alias ? ` · ${alias}` : ""}
    </p>
  );
}

export function ArticleCard({ article }) {
  const slug = article.alias.replace("/articles/", "");
  return (
    <article className="card">
      <h3>
        <Link to={`/articles/${slug}`}>{article.title}</Link>
      </h3>
      <Meta created={article.created} alias={article.alias} />
      <div className="body" dangerouslySetInnerHTML={{ __html: article.body }} />
    </article>
  );
}

export function PageCard({ page }) {
  return (
    <article className="card">
      <h3>
        <Link to={page.alias}>{page.heroTitle || page.title}</Link>
      </h3>
      <p className="meta">{page.alias}</p>
      {page.summary ? (
        <div className="body" dangerouslySetInnerHTML={{ __html: page.summary }} />
      ) : null}
    </article>
  );
}

export function EmptyState({ children }) {
  return <section className="card muted">{children}</section>;
}

export function LoadingState({ label = "Loading…" }) {
  return <section className="card muted">{label}</section>;
}

export function ErrorState({ error }) {
  return (
    <section className="card error">
      <h3>Could not load content</h3>
      <p>{error}</p>
    </section>
  );
}
