import { useUser } from "../context/UserContext";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

function Navbar() {
  const { user } = useUser();
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h2>E-Commerce React</h2>

      <div className="navbar-info">
        <span>👤 {user?.name}</span>
        <span>🛒 Carrito: {cart.length}</span>
      </div>
    </nav>
  );
}

export default Navbar;