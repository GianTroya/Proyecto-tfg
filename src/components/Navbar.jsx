import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";

export default function Navbar() {
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    background: "#f0f0f0",
    borderBottom: "1px solid #ccc"
  };

  const linksStyle = {
    display: "flex",
    gap: "20px"
  };

  return (
    <nav style={navStyle}>
      <div style={linksStyle}>
        <Link to="/clientes">Clientes</Link>
        <Link to="/productos">Productos</Link>
        <Link to="/facturas">Facturas</Link>
        <Link to="/informes">Informes</Link>
      </div>

      <LogoutButton />
    </nav>
  );
}
