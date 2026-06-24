// src/pages/Home.jsx
import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Home({ onNavigate, onViewProduct }) {
  const featured = products.filter((p) => p.featured);

  const benefits = [
    {
      icon: "🚚",
      title: "Free, Fast Shipping",
      desc: "Free delivery on every order over $50, arriving in 2-4 business days.",
    },
    {
      icon: "🔒",
      title: "Secure Checkout",
      desc: "Bank-level encryption keeps your payment details safe, every time.",
    },
    {
      icon: "↩️",
      title: "Easy 30-Day Returns",
      desc: "Changed your mind? Send it back within 30 days, no questions asked.",
    },
    {
      icon: "💬",
      title: "24/7 Support",
      desc: "Our team is always a message away if you ever need a hand.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="badge">New Season Arrivals</span>
            <h1>
              Everyday essentials, <span>beautifully made.</span>
            </h1>
            <p>
              Discover curated electronics, accessories, and home goods —
              designed to make daily life simpler and a little more
              delightful.
            </p>
            <div className="hero__actions">
              <button
                className="btn btn-primary"
                onClick={() => onNavigate("shop")}
              >
                Shop Now
              </button>
              <button
                className="btn btn-outline"
                onClick={() => onNavigate("about")}
              >
                Our Story
              </button>
            </div>
            <div className="hero__stats">
              <div>
                <strong>15k+</strong>
                <span>Happy Customers</span>
              </div>
              <div>
                <strong>500+</strong>
                <span>Quality Products</span>
              </div>
              <div>
                <strong>4.8/5</strong>
                <span>Average Rating</span>
              </div>
            </div>
          </div>
          <div className="hero__image">
            <img
              src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&q=80"
              alt="Featured product display"
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Hand-picked favorites our customers keep coming back for.
          </p>
          <div className="home-grid">
            {featured.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
          <div className="home-grid__more">
            <button className="btn btn-outline" onClick={() => onNavigate("shop")}>
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Why Choose Nova Cart</h2>
          <p className="section-subtitle">
            We sweat the details so your shopping experience doesn't have to
            be complicated.
          </p>
          <div className="benefits-grid">
            {benefits.map((b) => (
              <div className="benefit-card" key={b.title}>
                <div className="benefit-card__icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
