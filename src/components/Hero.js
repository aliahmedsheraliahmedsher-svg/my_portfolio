import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section id="hero" className="hero">
      <h1>Hi, I’m <span className="highlight">Ali Ahmed Sher</span></h1>
      <p>Graphic Designer | UI/UX Enthusiast | Creative Thinker</p>
      <a href="#portfolio" className="btn">View My Work</a>
    </section>
  );
}

export default Hero;
