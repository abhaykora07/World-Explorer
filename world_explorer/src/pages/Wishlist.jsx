import React, { useMemo } from "react";

const makeKey = (countryId, placeId) => `${countryId}:${placeId}`;

export default function Wishlist({
  countries,
  wishlist,
  visited,
  onToggleWishlist,
  onToggleVisited,
}) {
  const items = useMemo(() => {
    const list = [];
    for (const country of countries) {
      for (const place of country.places) {
        const key = makeKey(country.id, place.id);
        if (wishlist[key]) {
          list.push({ country, place, key });
        }
      }
    }
    return list;
  }, [countries, wishlist]);

  if (items.length === 0) {
    return (
      <section className="wishlist">
        <h2>Your Wishlist</h2>
        <p className="grid-subtitle">
          You haven't saved any places yet. Open a country from the Explore
          page and use “Save to wishlist” on your favorite spots.
        </p>
      </section>
    );
  }

  return (
    <section className="wishlist">
      <h2>Your Wishlist</h2>
      <p className="grid-subtitle">
        Track the places you dream of visiting. Mark them as visited once you’ve
        been there.
      </p>

      <div className="wishlist-grid">
        {items.map(({ country, place, key }) => {
          const isVisited = !!visited[key];
          return (
            <div className="wishlist-card" key={key}>
              <div
                className="wishlist-image"
                style={{ backgroundImage: `url(${place.image})` }}
              >
                <div className="wishlist-chip">{country.name}</div>
                {isVisited && <div className="visited-tag">Visited</div>}
              </div>
              <div className="wishlist-content">
                <h3>{place.name}</h3>
                <p className="wishlist-meta">
                  {country.continent} · {place.type}
                </p>
                <p className="wishlist-famous">
                  <strong>Famous for:</strong> {place.famousFor}
                </p>
                <p className="wishlist-description">{place.description}</p>

                <div className="wishlist-actions">
                  <button
                    className="btn btn-small btn-outline"
                    onClick={() => onToggleWishlist(country.id, place.id)}
                  >
                    Remove from wishlist
                  </button>
                  <button
                    className={
                      "btn btn-small" +
                      (isVisited ? " btn-filled" : " btn-ghost")
                    }
                    onClick={() => onToggleVisited(country.id, place.id)}
                  >
                    {isVisited ? "Mark as not visited" : "Mark as visited"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
