import { useState } from "react";

export function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = (pizza) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === pizza.id);
      if (exists) return prev.map((p) => p.id === pizza.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...pizza, qty: 1 }];
    });
  };

  const total = cart.reduce((sum, p) => sum + p.price * p.qty, 0);
  return { cart, addToCart, total };
}