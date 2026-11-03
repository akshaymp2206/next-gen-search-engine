
import { useState } from "react";
import "./App.css";
import SearchResults from "./components/SearchResults";

function App() {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const suggestions = [
    "What is Artificial Intelligence?",
    "Best programming languages to learn",
    "How does blockchain work?",
    "Latest technology trends"
  ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setShowResults(true);
  };

  if (showResults) {
    return (
      <SearchResults
        query={query}
        onBack={() => setShowResults(false)}
      />
    );
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <span className="logo-icon">✦</span>
          <span>
            Nova<span className="logo-light">Search</span>
          </span>
        </div>

        <div className="nav-right">
          <a href="#about">About</a>
          <button className="login-btn">Sign in</button>
        </div>
      </nav>

      <main className="hero">
        <div className="badge">
          <span className="status-dot"></span>
          A smarter way to explore information
        </div>

        <h1>
          Search beyond
          <br />
          <span>the ordinary.</span>
        </h1>

        <p className="subtitle">
          Discover information, explore ideas and find
          meaningful answers with intelligent search.
        </p>

        <form className="search-box" onSubmit={handleSearch}>
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Ask anything or search the web..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button type="submit" className="search-btn">
            Search <span>→</span>
          </button>
        </form>

        <div className="suggestions">
          <span className="suggestion-label">
            TRY SEARCHING
          </span>

          <div className="suggestion-list">
            {suggestions.map((item, index) => (
              <button
                key={index}
                onClick={() => setQuery(item)}
                className="suggestion-chip"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="features">
          <div className="feature">
            <span className="feature-icon">⌕</span>
            <div>
              <h3>Smart Search</h3>
              <p>Find relevant information</p>
            </div>
          </div>

          <div className="feature">
            <span className="feature-icon">✧</span>
            <div>
              <h3>AI Powered</h3>
              <p>Understand natural language</p>
            </div>
          </div>

          <div className="feature">
            <span className="feature-icon">◈</span>
            <div>
              <h3>Reliable Sources</h3>
              <p>Explore useful information</p>
            </div>
          </div>
        </div>
      </main>

      <footer id="about">
        <span>© 2026 NovaSearch</span>
        <span>Explore knowledge differently.</span>
      </footer>
    </div>
  );
}

export default App;
