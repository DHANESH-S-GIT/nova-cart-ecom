// src/App.jsx
import React, { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import "./App.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [shopSearch, setShopSearch] = useState("");

  // Central navigation handler — every page/component calls this instead
  // of managing its own routing logic.
  const handleNavigate = (page, options = {}) => {
    if (options.search !== undefined) setShopSearch(options.search);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={handleNavigate} onViewProduct={handleViewProduct} />;
      case "shop":
        return (
          <Shop onViewProduct={handleViewProduct} initialSearch={shopSearch} />
        );
      case "product":
        return (
          <ProductDetail
            product={selectedProduct}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
          />
        );
      case "about":
        return <About onNavigate={handleNavigate} />;
      case "contact":
        return <Contact />;
      case "cart":
        return <Cart onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} onViewProduct={handleViewProduct} />;
    }
  };

  return (
    <CartProvider>
      <div className="app">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="app__main">{renderPage()}</main>
        <Footer onNavigate={handleNavigate} />
        <Toast />
      </div>
    </CartProvider>
  );
}
