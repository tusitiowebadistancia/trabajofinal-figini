import { Link, NavLink } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderBottom: "1px solid #ddd"
    }}>
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none" }}>
        <h2>Mi E-commerce</h2>
      </Link>

      {/* Navegación */}
      <nav style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/category/zapatillas">Zapatillas</NavLink>
        <NavLink to="/category/remeras">Remeras</NavLink>

        {/* Carrito */}
        <CartWidget />
      </nav>
    </header>
  );
}
