// Devuelve las iniciales (máximo dos) de un nombre: "Ana López" -> "AL".
const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

// Círculo con las iniciales del usuario.
// size: "lg" para la tarjeta de perfil, "sm" para la navbar.
export const Avatar = ({ name, size = "lg" }) => (
  <span
    className={`profile-card__avatar ${size === "sm" ? "profile-card__avatar--sm" : ""}`}
    aria-hidden="true"
  >
    {getInitials(name)}
  </span>
);
