import { useState } from "react";

export default function ItemCount({ stock, initial = 1, onAdd }) {
  const safeInitial = Math.min(Math.max(initial, 1), stock || 1);
  const [count, setCount] = useState(safeInitial);

  const dec = () => setCount((c) => Math.max(1, c - 1));
  const inc = () => setCount((c) => Math.min(stock, c + 1));

  const handleAdd = () => {
    if (stock <= 0) return;
    onAdd(count);
  };

  return (
    <div style={{display:"flex", gap:8, alignItems:"center", marginTop:12}}>
      <button onClick={dec} disabled={count <= 1}>-</button>
      <span>{count}</span>
      <button onClick={inc} disabled={count >= stock}>+</button>
      <button onClick={handleAdd} disabled={stock <= 0}>
        Agregar
      </button>
    </div>
  );
}
