/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import "./Navbar.css";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaBars,
  FaTimes,
  FaMapMarkerAlt,
  FaCalendarCheck,
} from "react-icons/fa";

const Navbar = ({ onBookClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mapsLink =
    "https://www.google.com/maps/place/Evil+Tattoo+Studio+Aurangabad/@19.8812,75.3295,17z/data=!4m6!3m5!1s0x3bdb9960b8b0309f:0xf1343d9b9aeea537!8m2!3d19.8811682!4d75.3294761!16s%2Fg%2F11h1ywrmpk?hl=en&entry=ttu&g_ep=EgoyMDI2MDIxMS4wIKXMDSoASAFQAw%3D%3D";
  const whatsappLink = `https://wa.me/917776889133?text=${encodeURIComponent(
    "Hey Evil Tattoo Studio 🔥 I'm looking to get inked!"
  )}`;

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleBookClick = () => {
    closeMenu();
    if (onBookClick) {
      onBookClick();
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-container">
          <a href="/" className="nav-left" onClick={closeMenu}>
            <img src="/logo.png" alt="Evil Tattoo Logo" className="logo" />
            <span className="studio-name">
              EVIL TATTOO <br />
              STUDIO
            </span>
          </a>

          <div className={`nav-menu ${isOpen ? "active" : ""}`}>
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="menu-item"
              aria-label="Locate Us"
            >
              <FaMapMarkerAlt className="icon" />
              <span>Locate Us</span>
            </a>

            <a
              href="https://wa.me/917776889133?text=Hey%20Evil%20Tattoo%20Studio%20🔥%20I%20want%20to%20book%20a%20tattoo%20appointment!"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="menu-item"
              aria-label="WhatsApp Us"
            >
              <FaWhatsapp className="icon" />
              <span>WhatsApp</span>
            </a>

            <a
              href="tel:7776889133"
              onClick={closeMenu}
              className="menu-item"
              aria-label="Call Us"
            >
              <FaPhoneAlt className="icon" />
              <span>Call</span>
            </a>

            {/* Premium CTA Button - Opens Form Modal */}
            <button
              onClick={handleBookClick}
              className="book-btn"
              aria-label="Book Now"
            >
              <FaCalendarCheck /> <span>BOOK NOW</span>
            </button>
          </div>

          <button
            className="hamburger"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Overlay for mobile focus */}
      {isOpen && <div className="overlay" onClick={closeMenu} />}
    </>
  );
};

export default Navbar;