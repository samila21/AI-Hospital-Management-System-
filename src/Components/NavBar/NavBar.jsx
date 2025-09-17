// src/Components/NavBar/NavBar.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";  // 👈 react-scroll import
import "./Navbar.css";

const Navbar = ({ onBookClick }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle Dark/Light mode
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark");
    else document.body.classList.remove("dark");
  }, [darkMode]);

  // Close menu on link click
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <span className="full-name">MedTrust</span>
        <span className="short-name">MedTrust</span>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="home" smooth={true} duration={500} onClick={handleLinkClick}>
            Home
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} duration={500} onClick={handleLinkClick}>
            About
          </Link>
        </li>
        <li>
          <Link to="departments" smooth={true} duration={500} onClick={handleLinkClick}>
            Departments
          </Link>
        </li>
        <li>
          <Link to="facilities" smooth={true} duration={500} onClick={handleLinkClick}>
            Facilities
          </Link>
        </li>
        <li>
          <Link to="contact" smooth={true} duration={500} onClick={handleLinkClick}>
            Contact
          </Link>
        </li>
        <li onClick={() => { handleLinkClick(); onBookClick(); }}>
          Book Appointment
        </li>
        <li>
          <button
            className="mode-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "🌙" : "☀️"}
          </button>
        </li>
      </ul>

      {/* Hamburger for mobile */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
};

export default Navbar;
