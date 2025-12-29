import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../../firebase/services";
import ItemList from "./ItemList";

export default function ItemListContainer() {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError("");

    getProducts(categoryId)
      .then((data) => alive && setItems(data))
      .catch(() => alive && setError("No se pudieron cargar los productos."))
      .finally(() => alive && setLoading(false));

    return () => { alive = false; };
  }, [categoryId]);

  if (loading) return <p style={{padding:16}}>Cargando productos...</p>;
  if (error) return <p style={{padding:16}}>{error}</p>;
  if (items.length === 0) return <p style={{padding:16}}>No hay productos.</p>;

  return <ItemList items={items} />;
}
