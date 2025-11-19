import React from "react";
import MenuItem from "./components/MenuItem";
import { mainCourses, desserts } from "../data/menuData";

import "../styles/index.css";

export default function App() {
  const totalItems = mainCourses.length + desserts.length;

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Spice & Soul</h1>
        <p className="tagline">Delicious Food, Made Fresh Daily</p>
      </header>

      <section className="info">
        <p><strong>Total Items:</strong> {totalItems}</p>
        <p><strong>Hours:</strong> Open Daily: 11 AM - 10 PM</p>
        <p><strong>Contact:</strong> +91-98765-43210 | 123 Food Street, Bangalore</p>
      </section>

      <main className="menu-sections">
        <section className="category">
          <h2>Main Courses</h2>
          <div className="grid">
            {mainCourses.map(item => (
              <MenuItem key={item.id} {...item} />
            ))}
          </div>
        </section>

        <section className="category">
          <h2>Desserts</h2>
          <div className="grid">
            {desserts.map(item => (
              <MenuItem key={item.id} {...item} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Spice & Soul</p>
        <p><a href="mailto:hello@spiceandsoul.example">hello@spiceandsoul.example</a> | © 2025 Spice & Soul</p>
      </footer>
    </div>
  );
}
