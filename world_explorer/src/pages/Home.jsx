import React from "react";
import CountryCard from "../components/CountryCard";

export default function Home({ search, setSearch, countries, onOpenCountry }) {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-text">
          <h1>Travel the world, one country at a time.</h1>
          <p>
            Click on any country to dive into its top tourist places. Use the
            category filters in the navbar (Mountains, Beaches, Cities, etc.)
            and search to find your next dream destination.
          </p>
        </div>
      </section>

      <section className="controls" id="countries">
        <div className="control-group control-search">
          <label htmlFor="search">Search country or place</label>
          <div className="input-wrapper">
            <span className="input-icon">🔍</span>
            <input
              id="search"
              type="text"
              placeholder="Type India, Goa, Tokyo, Paris..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="control-group hint-group">
          <label>Tip</label>
          <div className="hint-box">
            Use the{" "}
            <span className="hint-pill">
              Mountains
            </span>{" "}
            /{" "}
            <span className="hint-pill">
              Beaches
            </span>{" "}
            /{" "}
            <span className="hint-pill">
              Cities
            </span>{" "}
            filters in the navbar to instantly narrow down to the vibe you like.
          </div>
        </div>
      </section>

      <section className="grid-section">
        <h2>Featured Countries</h2>
        <p className="grid-subtitle">
          Hover over a country card to preview different places. Click to open a
          full-screen view with detailed info, ratings, wishlist, and visited
          status.
        </p>

        <div className="countries-grid">
          {countries.length === 0 ? (
            <p className="empty-state">
              No countries match your search or filter. Try clearing the search
              or changing the category.
            </p>
          ) : (
            countries.map((country) => (
              <CountryCard
                key={country.id}
                country={country}
                onClick={onOpenCountry}
              />
            ))
          )}
        </div>
      </section>
    </>
  );
}
