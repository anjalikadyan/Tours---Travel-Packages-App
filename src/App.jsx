import React, { useEffect, useState } from "react";
import TourCard from "./components/TourCard.jsx";
import { fetchTours } from "./data/tours.js";

function App() {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadTours() {
      try {
        setLoading(true);
        const data = await fetchTours();
        if (isMounted) {
          setTours(data);
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load tours. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadTours();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleRemove = (id) => {
    setTours((prev) => prev.filter((tour) => tour.id !== id));
  };

  const handleReset = () => {
    // Re-fetch from the "API"
    setError("");
    setLoading(true);
    fetchTours()
      .then((data) => setTours(data))
      .catch(() => setError("Unable to reload tours."))
      .finally(() => setLoading(false));
  };

  const visibleTours = showFeaturedOnly ? tours.filter((t) => t.isFeatured) : tours;

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1 className="app-title">Tours & Travel Packages</h1>
          <p className="app-subtitle">
            Browse curated trips and plan your next getaway in a few clicks.
          </p>
        </div>

        <div className="app-actions">
          <label className="toggle">
            <input
              type="checkbox"
              checked={showFeaturedOnly}
              onChange={(e) => setShowFeaturedOnly(e.target.checked)}
            />
            <span className="toggle-slider" />
            <span className="toggle-label">Show featured only</span>
          </label>

          <button className="btn-secondary" onClick={handleReset}>
            Reset list
          </button>
        </div>
      </header>

      <main className="app-main">
        {loading && <p className="status status-loading">Loading tours...</p>}
        {error && <p className="status status-error">{error}</p>}

        {!loading && !error && visibleTours.length === 0 && (
          <div className="status status-empty">
            <p>No tours left to show.</p>
            <button className="btn-primary" onClick={handleReset}>
              Reload tours
            </button>
          </div>
        )}

        {!loading && !error && visibleTours.length > 0 && (
          <section className="tour-grid">
            {visibleTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} onRemove={handleRemove} />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;

