import { useState } from "react";
import ItemCount from "./ItemCount";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function ItemDetail({ item }) {
  const { addItem } = useCart();
  const [addedQty, setAddedQty] = useState(0);

  const onAdd = (qty) => {
    addItem(item, qty);
    setAddedQty(qty);
  };

  return (
    <section style={{padding:16, display:"grid", gap:16, gridTemplateColumns:"1fr 1fr"}}>
      <img src={item.image} alt={item.title} style={{width:"100%", borderRadius:12}} />
      <div>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <p><b>${item.price}</b></p>

        {item.stock <= 0 && <p>Producto sin stock</p>}

        {addedQty === 0 ? (
          <ItemCount stock={item.stock} initial={1} onAdd={onAdd} />
        ) : (
          <div style={{marginTop:12}}>
            <p>Agregaste {addedQty} unidad/es.</p>
            <Link to="/cart">Ir al carrito</Link>
          </div>
        )}
      </div>
    </section>
  );
}
