import PizzaCard from "./PizzaCard";
import DrinkCard from "./DrinkCard";

export default function Menu({ pizzas, drinks, addToCart }) {
  return (
    <section id="menu" className="menu">
      <h2 className="menu-title">Our Menu</h2>

      <div className="menu-section">
        <h3 className="section-label">🍕 Pizzas</h3>
        <div className="grid">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} onAdd={addToCart} />
          ))}
        </div>
      </div>

      <div className="menu-section">
        <h3 className="section-label">🥤 Drinks</h3>
        <div className="grid">
          {drinks.map((drink) => (
            <DrinkCard key={drink.id} drink={drink} onAdd={addToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}