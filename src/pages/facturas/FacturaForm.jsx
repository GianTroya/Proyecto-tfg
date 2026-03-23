import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function FacturaForm() {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [clienteId, setClienteId] = useState("");
  const [lineas, setLineas] = useState([
    { productoId: "", cantidad: 1 }
  ]);

  useEffect(() => {
    api.get("/clientes").then(res => setClientes(res.data));
    api.get("/productos").then(res => setProductos(res.data));
  }, []);

  const agregarLinea = () => {
    setLineas([...lineas, { productoId: "", cantidad: 1 }]);
  };

  const eliminarLinea = (index) => {
    setLineas(lineas.filter((_, i) => i !== index));
  };

  const actualizarLinea = (index, campo, valor) => {
    const nuevasLineas = [...lineas];
    nuevasLineas[index][campo] = valor;
    setLineas(nuevasLineas);
  };

  const crearFactura = async () => {
    const payload = {
      clienteId,
      lineas: lineas.map(l => ({
        productoId: Number(l.productoId),
        cantidad: Number(l.cantidad)
      }))
    };

    try {
      await api.post("/facturas", payload);
      navigate("/facturas");
    } catch (err) {
      console.error("Error creando factura:", err);
    }
  };

  return (
    <div>
      <Navbar />
      <h1>Nueva Factura</h1>

      <div>
        <label>Cliente:</label>
        <select value={clienteId} onChange={e => setClienteId(e.target.value)}>
          <option value="">Seleccione un cliente</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </div>

      <h2>Líneas</h2>

      {lineas.map((linea, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>
          <select
            value={linea.productoId}
            onChange={e => actualizarLinea(index, "productoId", e.target.value)}
          >
            <option value="">Seleccione producto</option>
            {productos.map(p => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            value={linea.cantidad}
            onChange={e => actualizarLinea(index, "cantidad", e.target.value)}
          />

          <button onClick={() => eliminarLinea(index)}>Eliminar</button>
        </div>
      ))}

      <button onClick={agregarLinea}>Agregar línea</button>

      <br /><br />

      <button onClick={crearFactura}>Crear factura</button>
    </div>
  );
}
