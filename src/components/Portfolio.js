import React from "react";
import "./Portfolio.css";

function Portfolio() {
  const projects = [
    { id: 1, title: "Logo Design", img: "https://via.placeholder.com/300" },
    { id: 2, title: "UI Mockup", img: "https://via.placeholder.com/300" },
    { id: 3, title: "Branding Kit", img: "https://via.placeholder.com/300" },
    { id: 4, title: "Poster Design", img: "https://via.placeholder.com/300" },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <h2>My Work</h2>
      <div className="grid">
        {projects.map((p) => (
          <div key={p.id} className="card">
            <img src={p.img} alt={p.title} />
            <h3>{p.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
