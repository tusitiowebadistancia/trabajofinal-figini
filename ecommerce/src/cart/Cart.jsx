import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import CartItem from "./CartItem";

export default function Cart() {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <section style={{padding:16}}>
        <h2>Carrito</h2>
        <p>Carrito vacío.</p>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <section style={{padding:16}}>
      <h2>Carrito</h2>

      <div style={{display:"grid", gap:12}}>
        {cart.map((p) => <CartItem key={p.id} product={p} />)}
      </div>

      <hr />
      <p><b>Total:</b> ${totalPrice}</p>

      <div style={{display:"flex", gap:12}}>
        <button onClick={clearCart}>Vaciar carrito</button>
        <Link to="/checkout">Finalizar compra</Link>
      </div>
    </section>
  );
}
