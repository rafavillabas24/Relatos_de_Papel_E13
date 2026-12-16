import { Link, useNavigate } from "react-router";
import { Modal } from "../Modal";
import { Button } from "../Button";

export const UserModal = ({ isOpen, onClose, user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    onClose();
  };

  const handleLogin = () => {
    onClose();
    navigate("/login");
  };

  const initials = user?.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Perfil"
      ignoreSelector="[data-user-toggle]"
      className="w-72"
    >
      <div className="mt-2 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          {user ? (
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary font-serif text-2xl font-black text-white"
              aria-hidden="true"
            >
              {initials}
            </div>
          ) : (
            <div
              className="flex size-16 shrink-0 items-center justify-center rounded-full bg-text/10 text-2xl text-text/50"
              aria-hidden="true"
            >
              <i className="fa-solid fa-user"></i>
            </div>
          )}

          <div className="min-w-0">
            {user ? (
              <>
                <p className="truncate font-serif">{user.name}</p>
                {user.email && (
                  <p className="truncate text-sm text-text/60">{user.email}</p>
                )}
                <Link
                  to="/profile"
                  onClick={onClose}
                  className="mt-1 flex items-center gap-1 text-md text-primary hover:underline"
                >
                  Ver perfil y pedidos
                </Link>
              </>
            ) : (
              <>
                <p className="font-serif">Bienvenido</p>
                <p className="text-sm text-text/60">
                  Inicia sesión para ver tus pedidos y guardar tus datos.
                </p>
              </>
            )}
          </div>
        </div>

        {user ? (
          <Button variant="outline" onClick={handleLogout}>
            <i
              className="fa-solid fa-right-from-bracket"
              aria-hidden="true"
            ></i>
            Cerrar sesión
          </Button>
        ) : (
          <Button variant="primary" onClick={handleLogin}>
            <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
            Iniciar sesión
          </Button>
        )}
      </div>
    </Modal>
  );
};
