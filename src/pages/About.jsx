// src/pages/About.jsx
import React from "react";
import "./About.css";

export default function About({ onNavigate }) {
  const team = [
    { name: "Ava Thompson", role: "Founder & CEO", initials: "AT" },
    { name: "Marcus Lee", role: "Head of Product", initials: "ML" },
    { name: "Priya Nair", role: "Lead Designer", initials: "PN" },
    { name: "Daniel Cruz", role: "Customer Experience", initials: "DC" },
  ];

  const values = [
    { title: "Quality First", desc: "Every product is tested and vetted before it earns a place in our catalog." },
    { title: "Honest Pricing", desc: "No inflated 'sale' prices — what you see is a fair price, every day." },
    { title: "People Over Profit", desc: "We build long-term trust with customers, not one-time transactions." },
  ];

  return (
    <div className="about">
      {/* Mission Hero */}
      <section className="about__hero">
        <div className="container about__hero-inner">
          <span className="badge">Our Story</span>
          <h1>We believe shopping should feel good, not stressful.</h1>
          <p>
            Nova Cart started in 2021 as a small side project between two
            friends who were tired of choosing between quality and
            affordability. Today, we've grown into a destination for
            thoughtfully made products — without the markup or the noise.
          </p>
        </div>
      </section>

      {/* Mission + Image */}
      <section className="section">
        <div className="container about__mission">
          <div className="about__mission-image">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80"
              alt="Our team working together"
            />
          </div>
          <div className="about__mission-copy">
            <h2 className="section-title">Our Mission</h2>
            <p>
              We exist to make great products accessible — curating items
              that are built to last, sourced responsibly, and priced
              honestly. Every item on Nova Cart is chosen by our small team,
              tested in our own homes, and only added to the shop once we'd
              happily buy it ourselves.
            </p>
            <div className="about__values">
              {values.map((v) => (
                <div className="about__value" key={v.title}>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section section--alt">
        <div className="container">
          <h2 className="section-title">Meet the Team</h2>
          <p className="section-subtitle">
            A small, dedicated crew working behind the scenes for you.
          </p>
          <div className="about__team-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-card__avatar">{member.initials}</div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about__cta">
        <div className="container about__cta-inner">
          <h2>Ready to find something you'll love?</h2>
          <button className="btn btn-primary" onClick={() => onNavigate("shop")}>
            Browse the Shop
          </button>
        </div>
      </section>
    </div>
  );
}
