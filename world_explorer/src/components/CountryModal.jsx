import React, { useEffect, useState } from "react";

const makeKey = (countryId, placeId) => `${countryId}:${placeId}`;

export default function CountryModal({
  country,
  wishlist,
  visited,
  onToggleWishlist,
  onToggleVisited,
  onClose,
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState("right"); // for animation

  useEffect(() => {
    setIndex(0);
    setDirection("right");
  }, [country]);

  if (!country) return null;

  const place = country.places[index];

  const renderStars = (rating) => {
    const full = Math.round(rating);
    return "★".repeat(full) + "☆".repeat(5 - full);
  };

  const key = makeKey(country.id, place.id);
  const isInWishlist = !!wishlist[key];
  const isVisited = !!visited[key];

  const hasPrev = index > 0;
  const hasNext = index < country.places.length - 1;

  const nextPlace = () => {
    if (hasNext) {
      setDirection("right");
      setIndex((prev) => prev + 1);
    }
  };

  const prevPlace = () => {
    if (hasPrev) {
      setDirection("left");
      setIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <button className="modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="modal-image-wrapper">
          <img
            key={place.id}
            src={place.image}
            alt={place.name}
            className={
              "modal-image " +
              (direction === "right" ? "slide-right" : "slide-left")
            }
          />

          {hasPrev && (
            <button className="modal-arrow-left" onClick={prevPlace}>
              ‹
            </button>
          )}

          {hasNext && (
            <button className="modal-arrow-right" onClick={nextPlace}>
              ›
            </button>
          )}

          <div className="modal-place-label">
            {place.name} · {place.type}
          </div>
        </div>

        <div className="modal-content">
          <h2>{country.name}</h2>
          <p className="modal-country-sub">
            {country.continent} · {country.places.length} tourist spots
          </p>

          <div className="modal-rating-row">
            <span className="modal-stars">{renderStars(place.rating)}</span>
            <span className="modal-rating-number">
              {place.rating.toFixed(1)} / 5
            </span>
          </div>

          <div className="modal-actions">
            <button
              className={
                "btn btn-small" + (isInWishlist ? " btn-filled" : "")
              }
              onClick={() => onToggleWishlist(country.id, place.id)}
            >
              {isInWishlist ? "Saved to wishlist" : "Save to wishlist"}
            </button>
            <button
              className={
                "btn btn-small btn-outline" +
                (isVisited ? " btn-outline-active" : "")
              }
              onClick={() => onToggleVisited(country.id, place.id)}
            >
              {isVisited ? "Visited" : "Mark as visited"}
            </button>
          </div>

          <p className="modal-famous">
            <strong>Currently viewing:</strong> {place.name} ({place.type})
          </p>
          <p className="modal-famous">
            <strong>Famous for:</strong> {place.famousFor}
          </p>

          <p className="modal-description">{place.description}</p>

          <div className="modal-country-description">
            <strong>About {country.name}:</strong> {country.description}
          </div>
        </div>
      </div>
    </div>
  );
}
