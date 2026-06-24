// src/pages/Cart.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart({ onNavigate }) {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container cart__empty">
        <div className="cart__empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <button className="btn btn-primary" onClick={() => onNavigate("shop")}>
          Start Shopping
        </button>
      </div>
    );
  }

  const shipping = cartTotal > 50 || cartTotal === 0 ? 0 : 5.99;
  const total = cartTotal + shipping;

  return (
    <div className="cart section">
      <div className="container">
        <h1 className="cart__title">Your Cart</h1>

        <div className="cart__layout">
          <div className="cart__items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item__info">
                  <h4>{item.title}</h4>
                  <p className="cart-item__category">{item.category}</p>
                  <button
                    className="cart-item__remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-item__qty">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__price">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="cart__summary">
            <h3>Order Summary</h3>
            <div className="cart__summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="cart__summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="cart__summary-row cart__summary-row--total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary btn-block">Checkout</button>
            <button
              className="btn btn-outline btn-block"
              onClick={() => onNavigate("shop")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
