import { useState } from "react";
import { pizzas } from "./data/pizzas";
import { useCart } from "./hooks/useCart";
import "./App.css";

function PizzaCard({ pizza, onAdd }) {
  return (
    <div className="card">
      <div className="pizza-emoji">{pizza.emoji}</div>
      <h3>{pizza.name}</h3>
      <p>{pizza.desc}</p>
      <div className="card-footer">
        <span className="price">${pizza.price}</span>
        <button onClick={() => onAdd(pizza)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default function App() {
  const { cart, addToCart, total } = useCart();
  const cartCount = cart.reduce((s, p) => s + p.qty, 0);

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <span className="logo">🍕 Napoli</span>
        <div className="cart-badge">
          🛒 <span>{cartCount}</span> · ${total.toFixed(2)}
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Authentic Italian<br /><em>Pizza, Delivered.</em></h1>
        <p>Wood-fired. Fresh daily. At your door in 30 minutes.</p>
        <a href="#menu" className="cta-btn">See Our Menu ↓</a>
      </section>

      {/* MENU */}
      <section id="menu" className="menu">
        <h2>Our Menu</h2>
        <div className="grid">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} onAdd={addToCart} />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Napoli Pizza · Made with ❤️ & React</p>
      </footer>
    </>
  );
}