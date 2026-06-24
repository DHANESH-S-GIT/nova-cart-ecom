// src/components/Header.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header({ currentPage, onNavigate }) {
  const { cartCount } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", key: "home" },
    { label: "Shop", key: "shop" },
    { label: "About", key: "about" },
    { label: "Contact", key: "contact" },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onNavigate("shop", { search: searchTerm });
    setMenuOpen(false);
  };

  const handleNavClick = (key) => {
    onNavigate(key);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container header__inner">
        {/* Logo */}
        <button
          className="header__logo"
          onClick={() => handleNavClick("home")}
          aria-label="Go to homepage"
        >
          <span className="header__logo-mark">N</span>
          <span className="header__logo-text">Nova&nbsp;Cart</span>
        </button>

        {/* Desktop nav */}
        <nav className="header__nav header__nav--desktop">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`header__nav-link ${
                currentPage === item.key ? "is-active" : ""
              }`}
              onClick={() => handleNavClick(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Search bar */}
        <form className="header__search" onSubmit={handleSearchSubmit}>
          <svg
            className="header__search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>

        {/* Cart + mobile toggle */}
        <div className="header__actions">
          <button
            className="header__cart"
            onClick={() => handleNavClick("cart")}
            aria-label="View cart"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span className="header__cart-badge">{cartCount}</span>
            )}
          </button>

          <button
            className="header__menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="header__nav header__nav--mobile">
          <form className="header__search header__search--mobile" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`header__nav-link ${
                currentPage === item.key ? "is-active" : ""
              }`}
              onClick={() => handleNavClick(item.key)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
