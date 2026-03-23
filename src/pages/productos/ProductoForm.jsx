import { useState } from "react";
import api from "../../api/axiosConfig";

export default function ProductoForm({ onProductoCreado }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [iva, setIva] = useState("");
  const [activo, setActivo] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/productos", {
        nombre,
        descripcion,
        precio: parseFloat(precio),
        iva: parseFloat(iva),
        activo
      });

      onProductoCreado(res.data);

      // limpiar formulario
      setNombre("");
      setDescripcion("");
      setPrecio("");
      setIva("");
      setActivo(true);

    } catch (err) {
      console.error("Error creando producto:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Crear producto</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="IVA (%)"
        value={iva}
        onChange={(e) => setIva(e.target.value)}
        required
      />

      <label>
        Activo:
        <input
          type="checkbox"
          checked={activo}
          onChange={(e) => setActivo(e.target.checked)}
        />
      </label>

      <button type="submit">Crear</button>
    </form>
  );
}
