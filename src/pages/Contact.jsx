// src/pages/Contact.jsx
import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) newErrors.message = "Please enter a message.";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const storeDetails = [
    { icon: "📍", label: "Address", value: "221B Market Street, Chennai, TN 600001" },
    { icon: "📞", label: "Phone", value: "+91 98765 43210" },
    { icon: "✉️", label: "Email", value: "support@novacart.com" },
    { icon: "🕘", label: "Hours", value: "Mon – Sat, 9:00 AM – 7:00 PM" },
  ];

  return (
    <div className="contact section">
      <div className="container">
        <div className="contact__heading">
          <h1>Get in Touch</h1>
          <p>
            Questions about an order, a product, or just want to say hello?
            We'd love to hear from you.
          </p>
        </div>

        <div className="contact__layout">
          {/* Form */}
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={errors.name ? "has-error" : ""}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={errors.email ? "has-error" : ""}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="How can we help?"
                className={errors.message ? "has-error" : ""}
              ></textarea>
              {errors.message && (
                <span className="form-error">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Send Message
            </button>

            {submitted && (
              <p className="contact__success">
                ✓ Thanks for reaching out — we'll reply within 24 hours.
              </p>
            )}
          </form>

          {/* Store Details */}
          <div className="contact__details">
            <div className="contact__map-placeholder">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5919219452825!2d80.27032!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52600c8e5e5e5d%3A0x3a52600c8e5e5e5d!2s221B%20Market%20Street%2C%20Chennai%2C%20Tamil%20Nadu%20600001!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" 
                height="400" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <ul className="contact__info-list">
              {storeDetails.map((item) => (
                <li key={item.label}>
                  <span className="contact__info-icon">{item.icon}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
