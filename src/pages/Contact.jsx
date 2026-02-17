/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import "./Contact.css";
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaClock, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can integrate with an email service here
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const whatsappLink = `https://wa.me/917776889133?text=${encodeURIComponent(
    `Hello! My name is ${formData.name || "there"}. I'm interested in getting a tattoo.`
  )}`;

  const mapsLink =
    "https://www.google.com/maps/place/Evil+Tattoo+Studio+Aurangabad/@19.8812,75.3295,17z/data=!4m6!3m5!1s0x3bdb9960b8b0309f:0xf1343d9b9aeea537!8m2!3d19.8811682!4d75.3294761!16s%2Fg%2F11h1ywrmpk?hl=en&entry=ttu";

  return (
    <section className="contact-container">
      <div className="contact-header">
        <h2 className="contact-title">Get In Touch</h2>
        <p className="contact-subtitle">
          Visit us, call, or message - we're here to bring your tattoo vision to life
        </p>
      </div>

      <div className="contact-wrapper">
        {/* Left Side - Contact Info */}
        <div className="contact-info-section">
          <div className="info-card">
            <div className="info-icon">
              <FaMapMarkerAlt />
            </div>
            <div className="info-content">
              <h3>Location</h3>
              <p>Evil Tattoo Studio</p>
              <p>Aurangabad, Maharashtra</p>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="info-link">
                View on Maps →
              </a>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <FaPhone />
            </div>
            <div className="info-content">
              <h3>Call Us</h3>
              <p>
                <a href="tel:+917776889133">+91 777 688 9133</a>
              </p>
              <p className="small-text">Available 10 AM - 8 PM</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <FaWhatsapp />
            </div>
            <div className="info-content">
              <h3>WhatsApp</h3>
              <p>
                <a href="https://wa.me/917776889133" target="_blank" rel="noopener noreferrer">
                  +91 777 688 9133
                </a>
              </p>
              <p className="small-text">Quick response guaranteed</p>
            </div>
          </div>
{/* 
          <div className="info-card">
            <div className="info-icon">
              <FaClock />
            </div>
            <div className="info-content">
              <h3>Working Hours</h3>
              <p>Mon - Sun: 10 AM - 8 PM</p>
              <p className="small-text">Appointments available</p>
            </div>
          </div> */}

          {/* <div className="info-card">
            <div className="info-icon">
              <FaEnvelope />
            </div>
            <div className="info-content">
              <h3>Email</h3>
              <p>
                <a href="mailto:contact@eviltattoostudio.com">
                  contact@eviltattoostudio.com
                </a>
              </p>
              <p className="small-text">We'll get back within 24 hours</p>
            </div>
          </div> */}
        </div>

        {/* Right Side - Map & Form */}
        <div className="contact-right-section">
          {/* Map Container */}
          <div className="map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3755.7846892379!2d75.32941!3d19.8812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb9960b8b0309f%3A0xf1343d9b9aeea537!2sEvil%20Tattoo%20Studio%20Aurangabad!5e0!3m2!1sen!2sin!4v1707897600000"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Evil Tattoo Studio Location"
            ></iframe>
          </div>

          {/* Contact Form */}
          {/* <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="form-title">Send us a Message</h3>

            {submitted && (
              <div className="success-message">
                ✅ Message sent! We'll get back to you soon.
              </div>
            )}

            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Tell us about your tattoo idea..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Send Message
            </button>

            <p className="form-help">
              Or message us directly on{" "}
              <a href="https://wa.me/917776889133" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </p>
          </form> */}
        </div>
      </div>
    </section>
  );
};

export default Contact;