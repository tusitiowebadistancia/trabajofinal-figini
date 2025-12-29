import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function CartWidget() {
  const { totalUnits } = useCart();

  return (
    <Link to="/cart" style={{ textDecoration: "none" }}>
      🛒
      {totalUnits > 0 && (
        <span style={{ marginLeft: 4 }}>
          ({totalUnits})
        </span>
      )}
    </Link>
  );
}
