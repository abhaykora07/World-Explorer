import React from "react";
import { NavLink } from "react-router-dom";

const TYPES = ["All", "Mountains", "Beaches", "Cities", "Heritage", "Nature"];

export default function Navbar({
  theme,
  onToggleTheme,
  selectedType,
  onTypeChange,
}) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">World Wide Travel</span>
        <NavLink to="/" className="nav-link">
          Explore
        </NavLink>
        <NavLink to="/wishlist" className="nav-link">
          Wishlist
        </NavLink>
        <NavLink to="/about" className="nav-link">
          About
        </NavLink>
      </div>

      <div className="nav-center">
        <div className="type-pills">
          {TYPES.map((type) => (
            <button
              key={type}
              className={
                "type-pill" + (selectedType === type ? " type-pill-active" : "")
              }
              onClick={() => onTypeChange(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="nav-right">
        <span className="theme-label">
          {theme === "light" ? "Light Mode" : "Dark Mode"}
        </span>
        <button className="theme-toggle" onClick={onToggleTheme}>
          <span className="toggle-thumb" />
        </button>
      </div>
    </nav>
  );
}
