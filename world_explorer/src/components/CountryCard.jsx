import React, { useEffect, useRef, useState } from "react";

export default function CountryCard({ country, onClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const intervalRef = useRef(null);

  const images = country.places.map((p) => p.image);

  useEffect(() => {
    if (hovering && images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 1700); // slightly slower
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setCurrentIndex(0);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [hovering, images.length]);

  const placeTypes = Array.from(new Set(country.places.map((p) => p.type)));

  return (
    <div
      className="country-card"
      onClick={() => onClick(country)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="country-image">
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${country.name} preview`}
          className="country-img slide-right"
        />
        <div className="country-overlay" />
        <div className="country-chip">{country.continent}</div>
        <div className="country-places-count">
          {country.places.length} spots
        </div>
      </div>
      <div className="country-content">
        <h3 className="country-title">{country.name}</h3>
        <p className="country-tagline">{country.tagline}</p>
        <div className="country-meta">
          <span className="country-types">{placeTypes.join(" • ")}</span>
        </div>
      </div>
    </div>
  );
}
