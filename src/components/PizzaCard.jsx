export default function PizzaCard({ pizza, onAdd }) {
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