import { useNavigate } from "react-router";
import { Button } from "../Button";

// Botón de la navbar para usuarios sin sesión: lleva al login.
export const LoginButton = () => {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate("/login")}
      variant="icon"
      aria-label="Iniciar sesión"
    >
      <i className="fa-solid fa-user" aria-hidden="true"></i>
    </Button>
  );
};
