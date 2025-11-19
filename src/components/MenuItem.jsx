import React from "react";

export default function MenuItem({ name, category, price, description, isVegetarian }) {
  return (
    <div className="menu-card">
      <div className="menu-card-header">
        <h3 className="menu-name">{name}</h3>
        <span className="menu-price">₹{price}</span>
      </div>

      <p className="menu-desc">{description}</p>

      <div className="menu-meta">
        <span className="menu-category">{category}</span>
        {isVegetarian && <span className="veg-badge">Vegetarian</span>}
      </div>
    </div>
  );
}
