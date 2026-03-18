import { Link } from "react-router-dom";
import { Hero } from "../components/LayoutBits";

export function NotFoundPage() {
  return (
    <main className="stack">
      <Hero eyebrow="404" title="Nothing matched that route" text="Try one of the seeded Drupal aliases instead." />
      <section className="card">
        <p>
          Go back to <Link to="/">home</Link> or visit <Link to="/about">/about</Link>.
        </p>
      </section>
    </main>
  );
}
