import { Link } from "react-router-dom";

export default function Item({ item }) {
  return (
    <article style={{border:"1px solid #ddd", borderRadius:12, padding:12}}>
      <img src={item.image} alt={item.title} style={{width:"100%", height:160, objectFit:"cover", borderRadius:10}} />
      <h3>{item.title}</h3>
      <p>${item.price}</p>
      <Link to={`/item/${item.id}`}>Ver detalle</Link>
    </article>
  );
}
