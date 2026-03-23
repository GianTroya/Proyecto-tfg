import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

export default function ClientesList({ clientes, onEdit, onDelete }) {

  return (
    <div>
      <h2>Clientes</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Dirección</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {clientes.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nombre}</td>
              <td>{c.email}</td>
              <td>{c.telefono}</td>
              <td>{c.direccion}</td>
              <td>
                <button onClick={() => onEdit(c)}>Editar</button>
                <button onClick={() => onDelete(c.id)}>Eliminar</button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
