// src/pages/ProductDetail.jsx
import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import "./ProductDetail.css";

export default function ProductDetail({ product, onNavigate, onViewProduct }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container product-detail__empty">
        <p>No product selected.</p>
        <button className="btn btn-primary" onClick={() => onNavigate("shop")}>
          Back to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-detail">
      <div className="container">
        <button className="product-detail__back" onClick={() => onNavigate("shop")}>
          ← Back to Shop
        </button>

        <div className="product-detail__layout">
          <div className="product-detail__image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="product-detail__info">
            <span className="badge">{product.category}</span>
            <h1>{product.title}</h1>

            <div className="product-detail__rating">
              <Stars rating={product.rating} />
              <span>{product.rating} out of 5</span>
            </div>

            <p className="product-detail__price">${product.price.toFixed(2)}</p>
            <p className="product-detail__description">{product.description}</p>

            <div className="product-detail__quantity">
              <span>Quantity</span>
              <div className="qty-selector">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <div className="product-detail__actions">
              <button
                className={`btn btn-primary btn-block ${added ? "is-added" : ""}`}
                onClick={handleAddToCart}
              >
                {added ? "✓ Added to Cart" : "Add to Cart"}
              </button>
            </div>

            <ul className="product-detail__meta">
              <li>✓ Free shipping on orders over $50</li>
              <li>✓ 30-day hassle-free returns</li>
              <li>✓ 1-year manufacturer warranty</li>
            </ul>
          </div>
        </div>

        {related.length > 0 && (
          <section className="product-detail__related">
            <h2 className="section-title">You Might Also Like</h2>
            <div className="product-detail__related-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} onViewDetails={onViewProduct} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="product-detail__stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < full ? "#ffb800" : "none"}
          stroke={i < full ? "#ffb800" : "#d4d4d4"}
          strokeWidth="1.5"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  );
}
