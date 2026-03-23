import { NavLink, Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ArticlesPage } from "./pages/ArticlesPage";
import { ArticlePage } from "./pages/ArticlePage";
import { PageByAliasPage } from "./pages/PageByAliasPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import SearchPage  from "./routes/SearchPage";

export default function App() {
  return (
    <div className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Drupal 11 + DDEV + React Router</p>
          <h1>grahamethompson.dev</h1>
        </div>
        <nav className="nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/search">Search</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/article/:alias" element={<ArticlePage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path=":alias" element={<PageByAliasPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </div>
  );
}
