// src/components/Footer.jsx
import React, { useState } from "react";
import "./Footer.css";

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-mark">N</span>
            <span>Nova Cart</span>
          </div>
          <p className="footer__tagline">
            Thoughtfully chosen products for everyday life — delivered fast,
            priced fair.
          </p>
          <div className="footer__socials">
            {["facebook", "instagram", "twitter", "youtube"].map((name) => (
              <a
                key={name}
                href="#"
                className="footer__social-icon"
                aria-label={name}
                onClick={(e) => e.preventDefault()}
              >
                <SocialIcon name={name} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <button onClick={() => onNavigate("home")}>Home</button>
            </li>
            <li>
              <button onClick={() => onNavigate("shop")}>Shop</button>
            </li>
            <li>
              <button onClick={() => onNavigate("about")}>About Us</button>
            </li>
            <li>
              <button onClick={() => onNavigate("contact")}>Contact</button>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <ul>
            <li>
              <button onClick={(e) => e.preventDefault()}>FAQs</button>
            </li>
            <li>
              <button onClick={(e) => e.preventDefault()}>Shipping & Returns</button>
            </li>
            <li>
              <button onClick={(e) => e.preventDefault()}>Track Order</button>
            </li>
            <li>
              <button onClick={(e) => e.preventDefault()}>Privacy Policy</button>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__newsletter">
          <h4>Stay in the loop</h4>
          <p>Get 10% off your first order plus new arrivals in your inbox.</p>
          <form onSubmit={handleSubscribe} className="footer__newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary">
              Subscribe
            </button>
          </form>
          {subscribed && (
            <p className="footer__newsletter-success">
              🎉 You're subscribed — welcome aboard!
            </p>
          )}
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} Nova Cart. All rights reserved.</p>
        <p className="footer__credit">Made for a class assignment, built with React.</p>
      </div>
    </footer>
  );
}

function SocialIcon({ name }) {
  const paths = {
    facebook:
      "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z",
    instagram:
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z",
    twitter:
      "M22 5.9c-.7.3-1.5.6-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a3.7 3.7 0 0 0-6.3 3.4A10.7 10.7 0 0 1 4.8 5a3.7 3.7 0 0 0 1.1 4.9c-.7 0-1.4-.2-2-.5 0 1.8 1.3 3.4 3 3.7-.6.2-1.3.2-1.9.1.5 1.5 2 2.6 3.7 2.7A10.6 10.6 0 0 1 2 18.1 10.8 10.8 0 0 0 7.8 20c7 0 10.8-5.9 10.8-11v-.5c.7-.5 1.4-1.2 1.9-2z",
    youtube:
      "M21.6 7.2s-.2-1.5-.8-2.2c-.8-.8-1.7-.8-2.1-.9C15.9 4 12 4 12 4h0s-3.9 0-6.7.2c-.4 0-1.3.1-2.1.9-.6.6-.8 2.2-.8 2.2S2.2 9 2.2 10.7v1.6C2.2 14 2.4 15.7 2.4 15.7s.2 1.5.8 2.2c.8.8 1.9.8 2.3.9 1.7.2 7.2.2 7.2.2s3.9 0 6.7-.2c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.2.8-2.2s.2-1.7.2-3.4v-1.6c0-1.7-.2-3.4-.2-3.4zM9.9 14.3V8.6l5.4 2.9-5.4 2.8z",
  };
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d={paths[name]} />
    </svg>
  );
}
