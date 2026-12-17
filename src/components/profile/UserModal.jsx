import { Link, useNavigate } from "react-router";
import { Modal } from "../Modal";
import { Button } from "../Button";
import { Avatar } from "./Avatar";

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

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Perfil"
      ignoreSelector="[data-user-toggle]"
      className="user-modal"
    >
      <div className="user-modal__body">
        <div className="user-modal__header">
          {user ? (
            <Avatar name={user.name} />
          ) : (
            <div className="user-modal__guest-avatar" aria-hidden="true">
              <i className="fa-solid fa-user"></i>
            </div>
          )}

          <div className="user-modal__identity">
            {user ? (
              <>
                <p className="user-modal__name">{user.name}</p>
                {user.email && (
                  <p className="user-modal__email">{user.email}</p>
                )}
                <Link
                  to="/profile"
                  onClick={onClose}
                  className="user-modal__link"
                >
                  Ver perfil y pedidos
                </Link>
              </>
            ) : (
              <>
                <p className="user-modal__name">Bienvenido</p>
                <p className="user-modal__text">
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
