import { useNavigate } from "react-router";
import { ProtectedRoute } from "../components/auth";
import { ProfileCard, OrderList } from "../components/profile";
import { useAuth } from "../hooks";

const ProfileContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="profile">
      <h1 className="page-title page-title--heavy">Mi perfil</h1>
      <p className="page-lead">
        Hola, {user.name.split(" ")[0]}. Aquí tienes tus datos y tus pedidos más
        recientes.
      </p>

      <div className="profile__layout">
        <div className="profile__sidebar">
          <ProfileCard user={user} onLogout={handleLogout} />
        </div>
        <OrderList userId={user.id} />
      </div>
    </div>
  );
};

export const ProfilePage = () => {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
};
