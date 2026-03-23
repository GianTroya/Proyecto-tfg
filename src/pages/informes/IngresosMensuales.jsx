import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";

// Importar Chart.js
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

// Registrar componentes de Chart.js
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function IngresosMensuales() {
  const [datos, setDatos] = useState([]);

  useEffect(() => {
    api.get("/informes/por-mes")
      .then(res => setDatos(res.data))
      .catch(err => console.error("Error cargando informe:", err));
  }, []);

  // Preparar datos para la gráfica
  const labels = datos.map(fila => fila.etiqueta);
  const totals = datos.map(fila => fila.total);

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: "Ingresos (€)",
        data: totals,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" }
    }
  };

  return (
    <div>
      <Navbar />
      <h1>Ingresos mensuales</h1>

      {/* TABLA */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Mes</th>
            <th>Total facturado (€)</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, i) => (
            <tr key={i}>
              <td>{fila.etiqueta}</td>
              <td>{fila.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Gráfica de ingresos</h2>

      {/* GRÁFICA */}
      <div style={{ width: "600px", marginTop: "20px" }}>
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
