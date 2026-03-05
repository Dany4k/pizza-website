import { useState } from "react";
import { pizzas } from "./data/pizzas";
import { drinks } from "./data/drinks";
import { useCart } from "./hooks/useCart";
import "./App.css";

import PizzaCard from "./components/PizzaCard";
import DrinkCard from "./components/DrinkCard";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Footer from "./components/Footer";

export default function App() {
  const { cart, addToCart, total } = useCart();
  const cartCount = cart.reduce((s, p) => s + p.qty, 0);

  return (
    <>
      {/* NAVBAR */}
      <Navbar cartCount={cartCount} total={total} />

      {/* HERO */}
      <Hero />

      {/* MENU */}
      <Menu pizzas={pizzas} drinks={drinks} addToCart={addToCart} />

      {/* FOOTER */}
      <Footer />
    </>
  );
}