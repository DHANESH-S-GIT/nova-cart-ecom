// src/components/ProductCard.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product, onViewDetails }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <button
        className="product-card__image-wrap"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.title}`}
      >
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-card__category">{product.category}</span>
      </button>

      <div className="product-card__body">
        <button
          className="product-card__title"
          onClick={() => onViewDetails(product)}
        >
          {product.title}
        </button>

        <div className="product-card__rating">
          <Stars rating={product.rating} />
          <span>{product.rating}</span>
        </div>

        <div className="product-card__footer">
          <span className="product-card__price">${product.price.toFixed(2)}</span>
          <button
            className="btn btn-primary product-card__add"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="product-card__stars" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="13"
          height="13"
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
