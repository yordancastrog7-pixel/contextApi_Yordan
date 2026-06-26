import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <section className="cart">
      <h2>Carrito de Compras</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          {cart.map((product) => (
            <div key={product.id} className="cart-item">
              <span>
                {product.name} - ${product.price.toLocaleString()}
              </span>

              <button onClick={() => removeFromCart(product.id)}>
                Eliminar
              </button>
            </div>
          ))}

          <h3>Total: ${total.toLocaleString()}</h3>

          <button onClick={clearCart}>
            Vaciar carrito
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;