import Navbar from "../../components/Navbar";
import { Link } from "react-router-dom";

export default function Informes() {
  return (
    <div>
      <Navbar />
      <h1>Informes</h1>

      <p>Selecciona un informe para ver los detalles:</p>

      <ul>
        <li>
          <Link to="/informes/por-mes">Ingresos mensuales</Link>
        </li>

        <li>
          <Link to="/informes/por-cliente">Ingresos por cliente</Link>
        </li>

        <li>
          <Link to="/informes/entre-fechas">Informe entre fechas</Link>
        </li>
      </ul>
    </div>
  );
}
