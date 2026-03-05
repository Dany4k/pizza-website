import PizzaCard from "./PizzaCard";
export default function Menu({ pizzas, addToCart }) {
  return (
      <section id="menu" className="menu">
        <h2>Our Menu</h2>
        <div className="grid">
          {pizzas.map((pizza) => (
            <PizzaCard key={pizza.id} pizza={pizza} onAdd={addToCart} />
          ))}
        </div>
      </section>
  );
}