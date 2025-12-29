import Item from "./Item";

export default function ItemList({ items }) {
  return (
    <div style={{display:"grid", gap:16, padding:16, gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))"}}>
      {items.map((it) => <Item key={it.id} item={it} />)}
    </div>
  );
}
