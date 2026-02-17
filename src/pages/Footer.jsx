import React from "react";
import "./Footer.css";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <img src="/logo.png" alt="Evil Tattoo" className="footer-logo" />
          <p>Art that stays. Quality that lasts.</p>
        </div>

        <div className="footer-socials">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaFacebookF /></a>
          <a href="https://wa.me/917776889133"><FaWhatsapp /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Evil Tattoo Studio. All rights reserved.</p>
        <p className="developer-credit">
          Made by <a href="https://shauryait.vercel.app" target="_blank" rel="noreferrer">shauryait.vercel.app</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;