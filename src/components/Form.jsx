import React, { useState } from "react";
import "./Form.css";
import { FaTimes } from "react-icons/fa";

const Form = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    tattooIdea: "",
    appointmentDate: "",
    appointmentTime: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Format the message for WhatsApp
    const message = `
Hello! I'd like to book an appointment at Evil Tattoo Studio.

*Personal Details:*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*Tattoo Details:*
${formData.tattooIdea}

*Preferred Appointment:*
Date: ${formData.appointmentDate}
Time: ${formData.appointmentTime}

Looking forward to hearing from you! 🔥
    `.trim();

    // Redirect to WhatsApp with the message
    const whatsappLink = `https://wa.me/917776889133?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, "_blank");

    // Show success message
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      tattooIdea: "",
      appointmentDate: "",
      appointmentTime: "",
    });

    // Close form after 2 seconds
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  if (!isOpen) return null;

  return (
    <div className="form-backdrop" onClick={handleBackdropClick}>
      <div className="form-modal">
        <button className="close-btn" onClick={onClose} aria-label="Close form">
          <FaTimes />
        </button>

        {submitted ? (
          <div className="success-container">
            <div className="success-icon">✅</div>
            <h2>Booking Request Sent!</h2>
            <p>
              Redirecting you to WhatsApp to confirm your appointment details...
            </p>
          </div>
        ) : (
          <>
            <div className="form-header">
              <h2>Book Your Tattoo</h2>
              <p>Fill in your details and we'll confirm on WhatsApp</p>
            </div>

            <form onSubmit={handleSubmit} className="booking-form">
              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Tattoo Idea */}
              <div className="form-group">
                <label htmlFor="tattooIdea">Tattoo Idea / Description *</label>
                <textarea
                  id="tattooIdea"
                  name="tattooIdea"
                  placeholder="Describe your tattoo idea, style, size, placement, etc."
                  rows="4"
                  value={formData.tattooIdea}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              {/* Appointment Date */}
              <div className="form-group">
                <label htmlFor="appointmentDate">Preferred Date *</label>
                <input
                  type="date"
                  id="appointmentDate"
                  name="appointmentDate"
                  min={today}
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Appointment Time */}
              <div className="form-group">
                <label htmlFor="appointmentTime">Preferred Time *</label>
                <input
                  type="time"
                  id="appointmentTime"
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="submit-btn">
                Send to WhatsApp
              </button>

              <p className="form-footer">
                * Required fields. We'll contact you via WhatsApp to confirm!
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Form;