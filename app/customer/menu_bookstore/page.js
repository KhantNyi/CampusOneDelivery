"use client";

import { useEffect, useMemo, useState } from "react";
import { addToCart, getMenuForVendor, setSelectedVendor } from "@/lib/legacy";

export default function MenuBookstorePage() {
  const [items, setItems] = useState([]);
  const vendorName = "BookStore";

  useEffect(() => {
    setSelectedVendor(vendorName);
    setItems(getMenuForVendor(vendorName.toLowerCase()));
    document.title = vendorName + " Menu";
  }, []);

  const fallbackFor = useMemo(
    () => (name) =>
      "https://loremflickr.com/400/300/stationery,product," + encodeURIComponent(name.split(" ")[0]) + "/all",
    []
  );

  const handleAdd = (item) => {
    addToCart(item.name, item.price);
    window.alert(item.name + " added to cart");
  };

  const handleLoad = (event) => {
    event.currentTarget.classList.add("loaded");
    if (event.currentTarget.parentElement) {
      event.currentTarget.parentElement.classList.remove("shimmer");
    }
  };

  const handleError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "https://loremflickr.com/400/300/stationery,item/all";
    event.currentTarget.classList.add("loaded");
    if (event.currentTarget.parentElement) {
      event.currentTarget.parentElement.classList.remove("shimmer");
    }
  };

  return (
    <div className="container">
      <div className="top-nav">
        <div className="page-title" style={{ margin: 0 }}>{vendorName}</div>
      </div>

      <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 20, textAlign: "center" }}>
        Your books, for minds
      </p>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 15, textAlign: "center" }}>Menu</h3>

      <div id="menuGrid" className="menu-grid">
        {items.map((item) => (
          <div className="menu-card" key={item.name}>
            <div className="menu-img shimmer">
              <img
                src={item.img || fallbackFor(item.name)}
                alt={item.name}
                onLoad={handleLoad}
                onError={handleError}
              />
              <button className="add-btn-overlay" onClick={() => handleAdd(item)}>+</button>
            </div>
            <div className="menu-details">
              <div className="menu-name">{item.name}</div>
              <div className="menu-price">{item.price} THB</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}