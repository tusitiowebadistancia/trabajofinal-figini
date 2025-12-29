import { useCart } from "../../context/CartContext";

export default function CartItem({ product }) {
  const { removeItem } = useCart();
  const subtotal = product.qty * product.price;

  return (
    <article style={{border:"1px solid #ddd", borderRadius:12, padding:12, display:"flex", justifyContent:"space-between", gap:12}}>
      <div>
        <h4 style={{margin:0}}>{product.title}</h4>
        <small>Precio: ${product.price}</small><br/>
        <small>Cantidad: {product.qty}</small><br/>
        <small><b>Subtotal:</b> ${subtotal}</small>
      </div>

      <button onClick={() => removeItem(product.id)}>Eliminar</button>
    </article>
  );
}
