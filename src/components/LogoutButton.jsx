import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Quitamos las credenciales guardadas
    delete api.defaults.auth;

    // Redirigimos al login
    navigate("/");
  };

  return (
    <button onClick={handleLogout}>
      Cerrar sesión
    </button>
  );
}
