import React from "react";

export default function ProductosList({ productos, onEdit, onDelete }) {
  return (
    <div>
      <h2>Productos</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>IVA (%)</th>
            <th>Activo</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nombre}</td>
              <td>{p.descripcion}</td>
              <td>{p.precio}</td>
              <td>{p.iva}</td>
              <td>{p.activo ? "Sí" : "No"}</td>
              <td>
                <button onClick={() => onEdit(p)}>Editar</button>
                <button onClick={() => onDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
