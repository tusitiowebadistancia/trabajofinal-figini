import { useState } from "react";
import { createOrder } from "../../firebase/services";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

export default function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState({ name:"", phone:"", email:"" });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [error, setError] = useState("");

  if (cart.length === 0 && !orderId) {
    return (
      <section style={{padding:16}}>
        <h2>Checkout</h2>
        <p>No hay productos para comprar.</p>
        <Link to="/">Ir al catálogo</Link>
      </section>
    );
  }

  const handleChange = (e) => {
    setBuyer((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    if (!buyer.name.trim()) return "Ingresá tu nombre.";
    if (!buyer.phone.trim()) return "Ingresá tu teléfono.";
    if (!buyer.email.trim() || !buyer.email.includes("@")) return "Ingresá un email válido.";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const msg = validate();
    if (msg) return setError(msg);

    setLoading(true);
    setError("");

    try {
      const order = {
        buyer,
        items: cart.map(({ id, title, price, qty }) => ({ id, title, price, qty })),
        total: totalPrice,
      };

      const id = await createOrder(order);
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError("No se pudo generar la orden. Intentá nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <section style={{padding:16}}>
        <h2>¡Compra confirmada!</h2>
        <p>Tu ID de orden es:</p>
        <p style={{fontFamily:"monospace", fontSize:18}}><b>{orderId}</b></p>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  return (
    <section style={{padding:16}}>
      <h2>Checkout</h2>
      <p><b>Total a pagar:</b> ${totalPrice}</p>

      <form onSubmit={handleSubmit} style={{display:"grid", gap:10, maxWidth:420}}>
        <input name="name" placeholder="Nombre" value={buyer.name} onChange={handleChange} />
        <input name="phone" placeholder="Teléfono" value={buyer.phone} onChange={handleChange} />
        <input name="email" placeholder="Email" value={buyer.email} onChange={handleChange} />

        {error && <p style={{color:"crimson"}}>{error}</p>}
        <button disabled={loading}>{loading ? "Generando orden..." : "Confirmar compra"}</button>
      </form>
    </section>
  );
}
