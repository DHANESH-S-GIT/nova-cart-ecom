// src/pages/Shop.jsx
import React, { useState, useEffect, useMemo } from "react";
import products, { categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import "./Shop.css";

const PRICE_MAX = 200;

export default function Shop({ onViewProduct, initialSearch = "" }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [sortBy, setSortBy] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep search in sync if the user searches again from the header
  useEffect(() => {
    setSearchTerm(initialSearch);
  }, [initialSearch]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesPrice = p.price <= maxPrice;
      const matchesSearch = p.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, maxPrice, searchTerm, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setMaxPrice(PRICE_MAX);
    setSearchTerm("");
    setSortBy("default");
  };

  return (
    <div className="shop">
      <div className="container shop__header">
        <div>
          <h1>Shop All Products</h1>
          <p>{filteredProducts.length} products found</p>
        </div>
        <button
          className="btn btn-outline shop__filter-toggle"
          onClick={() => setFiltersOpen((o) => !o)}
        >
          {filtersOpen ? "Close Filters" : "Filters"}
        </button>
      </div>

      <div className="container shop__layout">
        {/* Sidebar */}
        <aside className={`shop__sidebar ${filtersOpen ? "is-open" : ""}`}>
          <div className="shop__filter-group">
            <h3>Search</h3>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="shop__search-input"
            />
          </div>

          <div className="shop__filter-group">
            <h3>Category</h3>
            <ul className="shop__category-list">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    className={selectedCategory === cat ? "is-active" : ""}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="shop__filter-group">
            <h3>
              Max Price: <span>${maxPrice}</span>
            </h3>
            <input
              type="range"
              min="0"
              max={PRICE_MAX}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="shop__price-slider"
            />
            <div className="shop__price-labels">
              <span>$0</span>
              <span>${PRICE_MAX}+</span>
            </div>
          </div>

          <button className="btn btn-outline btn-block" onClick={resetFilters}>
            Reset Filters
          </button>
        </aside>

        {/* Product Grid */}
        <div className="shop__main">
          <div className="shop__sort">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="shop__grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={onViewProduct}
                />
              ))}
            </div>
          ) : (
            <div className="shop__empty">
              <p>No products match your filters.</p>
              <button className="btn btn-primary" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
