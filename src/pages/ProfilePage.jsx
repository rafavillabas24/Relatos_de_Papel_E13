import { useNavigate } from "react-router";
import { ProtectedRoute } from "../components/auth/ProtectedRoute";
import { ProfileCard } from "../components/profile/ProfileCard";
import { OrderList } from "../components/profile/OrderList";
import { useAuth } from "../hooks/useAuth";

const ProfileContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="font-serif text-3xl font-black">Mi perfil</h1>
      <p className="mt-3 mb-8 text-text-muted">
        Hola, {user.name.split(" ")[0]}. Aquí tienes tus datos y tus pedidos
        más recientes.
      </p>

      <div className="grid gap-8 md:grid-cols-[340px_1fr] md:gap-12">
        <div className="md:sticky md:top-6 md:self-start">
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
