export default function Navbar({ cartCount, total }) {
  return (
    <nav className="navbar">
      <span className="logo">🍕 Napoli</span>
      <div className="cart-badge">
        🛒 <span>{cartCount}</span> · ${total.toFixed(2)}
      </div>
    </nav>
  );
}