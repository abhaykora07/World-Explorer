import React from "react";

export default function About() {
  return (
    <section className="about-page">
      <h2>About World Explorer</h2>
      <p>
        World Explorer is a concept travel app built using only HTML, CSS,
        JavaScript, React, and React Router. It showcases:
      </p>
      <ul className="about-list">
        <li>Country-wise tourist spots with HD images</li>
        <li>Dark / light theme toggle with smooth transitions</li>
        <li>Hover-based image slideshows per country</li>
        <li>Full-screen modal with next / previous place navigation</li>
        <li>Wishlist saving and visited / not visited status</li>
        <li>Multi-page routing with an Explore page and Wishlist page</li>
      </ul>
      <p>
        You can extend this by connecting it to a backend, adding user accounts,
        or pulling live travel data from APIs.
      </p>
    </section>
  );
}
