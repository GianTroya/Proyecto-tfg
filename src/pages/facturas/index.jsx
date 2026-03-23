import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Facturas() {
  const [facturas, setFacturas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/facturas")
      .then(res => setFacturas(res.data))
      .catch(err => console.error("Error cargando facturas:", err));
  }, []);

  const handleEliminar = async (id) => {
    if (!confirm("¿Seguro que quieres eliminar esta factura?")) return;

    try {
      await api.delete(`/facturas/${id}`);
      setFacturas(facturas.filter(f => f.id !== id));
    } catch (err) {
      console.error("Error eliminando factura:", err);
    }
  };

  const handlePdf = (id) => {
    window.open(`http://localhost:8080/api/facturas/${id}/pdf`, "_blank");
  };

  return (
    <div>
      <Navbar />
      <h1>Facturas</h1>

      <button onClick={() => navigate("/facturas/nueva")}>
        Crear factura
      </button>

      <table border="1" cellPadding="8" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Base</th>
            <th>IVA</th>
            <th>Total</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {facturas.map(f => (
            <tr key={f.id}>
              <td>{f.id}</td>
              <td>{f.fecha}</td>
              <td>{f.cliente?.nombre}</td>
              <td>{f.baseImponible.toFixed(2)}</td>
              <td>{f.ivaTotal.toFixed(2)}</td>
              <td>{f.total.toFixed(2)}</td>
              <td>
                <button onClick={() => navigate(`/facturas/${f.id}`)}>
                  Ver
                </button>

                <button onClick={() => handleEliminar(f.id)}>
                  Eliminar
                </button>

                <button onClick={() => handlePdf(f.id)}>
                  PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
