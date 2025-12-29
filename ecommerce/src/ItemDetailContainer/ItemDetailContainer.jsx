import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../firebase/services";
import ItemDetail from "./ItemDetail";

export default function ItemDetailContainer() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);

    getProductById(itemId)
      .then((data) => alive && setItem(data))
      .finally(() => alive && setLoading(false));

    return () => { alive = false; };
  }, [itemId]);

  if (loading) return <p style={{padding:16}}>Cargando detalle...</p>;
  if (!item) return <p style={{padding:16}}>Producto no encontrado.</p>;

  return <ItemDetail item={item} />;
}
