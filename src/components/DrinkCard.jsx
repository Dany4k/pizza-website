export default function DrinkCard({ drink, onAdd }) {
  return (
    <div className="card">
      <div className="drink-emoji">{drink.emoji}</div>
      <h3>{drink.name}</h3>
      <p>{drink.desc}</p>
      <div className="card-footer">
        <span className="price">${drink.price}</span>
        <button onClick={() => onAdd(drink)}>Add to Cart</button>
      </div>
    </div>
  );
}