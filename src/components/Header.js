import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <h2 className="logo">Ali Ahmed Sher</h2>
      <nav>
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
