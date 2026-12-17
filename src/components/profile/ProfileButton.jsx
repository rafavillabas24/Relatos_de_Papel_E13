import { useNavigate } from "react-router";
import { Button } from "../Button";
import { Avatar } from "./Avatar";

// Botón de la navbar para usuarios con sesión: muestra el avatar y lleva al perfil.
export const ProfileButton = ({ user }) => {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate("/profile")}
      variant="icon"
      aria-label={`Perfil de ${user.name}`}
    >
      <Avatar name={user.name} size="sm" />
    </Button>
  );
};
