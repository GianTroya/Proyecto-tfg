import { useState } from "react";
import api from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";

// Chart.js
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

import { Pie } from "react-chartjs-2";

// Registrar componentes
ChartJS.register(ArcElement, Tooltip, Legend);

export default function InformeEntreFechas() {
  const [inicio, setInicio] = useState("");
  const [fin, setFin] = useState("");
  const [resultado, setResultado] = useState(null);

  const consultar = async (e) => {
    e.preventDefault();

    try {
      const res = await api.get(`/informes/entre-fechas?inicio=${inicio}&fin=${fin}`);
      setResultado(res.data);
    } catch (err) {
      console.error("Error cargando informe:", err);
    }
  };

  // Datos para la gráfica circular
  const chartData = resultado
    ? {
        labels: ["Total del periodo"],
        datasets: [
          {
            data: [resultado.total],
            backgroundColor: ["rgba(54, 162, 235, 0.6)"],
            borderColor: ["rgba(54, 162, 235, 1)"],
            borderWidth: 1
          }
        ]
      }
    : null;

  return (
    <div>
      <Navbar />
      <h1>Informe entre fechas</h1>

      {/* FORMULARIO */}
      <form onSubmit={consultar} style={{ marginBottom: "20px" }}>
        <label>
          Fecha inicio:
          <input
            type="date"
            value={inicio}
            onChange={(e) => setInicio(e.target.value)}
            required
          />
        </label>

        <label style={{ marginLeft: "20px" }}>
          Fecha fin:
          <input
            type="date"
            value={fin}
            onChange={(e) => setFin(e.target.value)}
            required
          />
        </label>

        <button type="submit" style={{ marginLeft: "20px" }}>
          Consultar
        </button>
      </form>

      {/* RESULTADO */}
      {resultado && (
        <div style={{ marginTop: "20px" }}>
          <h2>{resultado.etiqueta}</h2>
          <h3>Total facturado: {resultado.total.toFixed(2)} €</h3>

          {/* GRÁFICA CIRCULAR */}
          <div style={{ width: "300px", marginTop: "20px" }}>
            <Pie data={chartData} />
          </div>
        </div>
      )}
    </div>
  );
}
