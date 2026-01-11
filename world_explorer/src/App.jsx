import React, { useEffect, useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { COUNTRIES } from "./data/countries";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import CountryModal from "./components/CountryModal";

const makeKey = (countryId, placeId) => `${countryId}:${placeId}`;

export default function App() {
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [wishlist, setWishlist] = useState({});
  const [visited, setVisited] = useState({});
  const [activeCountry, setActiveCountry] = useState(null);

  // Load theme, wishlist, visited from localStorage
  useEffect(() => {
    const storedTheme = localStorage.getItem("we-theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      document.documentElement.setAttribute("data-theme", storedTheme);
    }

    try {
      const wl = JSON.parse(localStorage.getItem("we-wishlist") || "{}");
      const vs = JSON.parse(localStorage.getItem("we-visited") || "{}");
      setWishlist(wl);
      setVisited(vs);
    } catch {
      // ignore
    }
  }, []);

  // Persist theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("we-theme", theme);
  }, [theme]);

  // Persist wishlist & visited
  useEffect(() => {
    localStorage.setItem("we-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("we-visited", JSON.stringify(visited));
  }, [visited]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleToggleWishlist = (countryId, placeId) => {
    setWishlist((prev) => {
      const key = makeKey(countryId, placeId);
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  };

  const handleToggleVisited = (countryId, placeId) => {
    setVisited((prev) => {
      const key = makeKey(countryId, placeId);
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  };

  const filteredCountries = useMemo(() => {
    const term = search.trim().toLowerCase();

    return COUNTRIES.filter((country) => {
      const matchesSearch =
        term.length === 0 ||
        country.name.toLowerCase().includes(term) ||
        country.places.some((p) => p.name.toLowerCase().includes(term));

      const matchesType =
        selectedType === "All" ||
        country.places.some((p) => p.type === selectedType);

      return matchesSearch && matchesType;
    });
  }, [search, selectedType]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
      />

      <main className="app">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                search={search}
                setSearch={setSearch}
                countries={filteredCountries}
                onOpenCountry={setActiveCountry}
              />
            }
          />
          <Route
            path="/wishlist"
            element={
              <Wishlist
                countries={COUNTRIES}
                wishlist={wishlist}
                visited={visited}
                onToggleWishlist={handleToggleWishlist}
                onToggleVisited={handleToggleVisited}
              />
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <CountryModal
        country={activeCountry}
        wishlist={wishlist}
        visited={visited}
        onToggleWishlist={handleToggleWishlist}
        onToggleVisited={handleToggleVisited}
        onClose={() => setActiveCountry(null)}
      />
    </>
  );
}
