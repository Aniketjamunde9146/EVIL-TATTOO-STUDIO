import React from "react";
import "./Home.css";
import { FaArrowRight, FaFire } from "react-icons/fa";

const Home = () => {
  const whatsappLink = `https://wa.me/917776889133?text=${encodeURIComponent("Hey Evil Tattoo Studio 🔥 I want to discuss a design!")}`;

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <div className="badge">
            <FaFire /> <span>Premier Tattoo Artistry</span>
          </div>
          <h1>
            Wear Your <span className="highlight">Soul</span> <br />
            On Your Skin.
          </h1>
          <p className="hero-description">
            At <strong>Evil Tattoo Studio</strong>, we don't just ink; we create
            masterpieces. From hyper-realistic portraits to bold traditional
            blackwork, our art is designed to last a lifetime.
          </p>

          <div className="hero-btns">
            <a href={whatsappLink} className="cta-main">
              Book An Appointment <FaArrowRight />
            </a>
            
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">10+</span>
              <span className="stat-text">Years Exp.</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">500+</span>
              <span className="stat-text">Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <div className="image-border-glow">
            <img src="/logo.png" alt="Evil Tattoo Main Logo" className="hero-logo-img" />
          </div>
          {/* Decorative elements */}
          <div className="circle-gradient"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;