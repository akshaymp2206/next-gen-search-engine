
import { useEffect, useState } from "react";
import "./SearchResults.css";

function SearchResults({ query, onBack }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/search?q=${encodeURIComponent(query)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Search failed");
        }

        setResults(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <div className="results-page">
      <nav className="results-navbar">
        <button className="results-logo" onClick={onBack}>
          ✦ NovaSearch
        </button>

        <button className="back-btn" onClick={onBack}>
          ← Home
        </button>
      </nav>

      <main className="results-container">
        <h2>Search Results</h2>

        <p className="results-query">
          Results for: <span>"{query}"</span>
        </p>

        {loading && <p>Searching NovaSearch...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>
            <p className="results-count">
              About {results.length} results found
            </p>

            <div className="results-list">
              {results.length === 0 ? (
                <p>No matching results found.</p>
              ) : (
                results.map((result) => (
                  <article className="result-card" key={result.id}>
                    <p className="result-source">
                      {result.source_domain}
                    </p>

                    <a
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="result-title"
                    >
                      {result.title || result.url}
                    </a>

                    <p className="result-url">{result.url}</p>

                    <p className="result-description">
                      {result.content?.slice(0, 300)}
                      {result.content?.length > 300 ? "..." : ""}
                    </p>
                  </article>
                ))
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default SearchResults;
