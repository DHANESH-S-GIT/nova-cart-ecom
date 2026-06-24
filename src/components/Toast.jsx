// src/components/Toast.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import "./Toast.css";

export default function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="toast">
      <span className="toast__icon">✓</span>
      <span>{toast}</span>
    </div>
  );
}
