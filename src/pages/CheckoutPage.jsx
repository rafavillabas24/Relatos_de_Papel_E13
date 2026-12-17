import { ProtectedRoute } from "../components/auth";
import { PaymentStep } from "../components/checkout/PaymentStep";
import { useAuth } from "../hooks";

const CheckoutContent = () => {
  const { user } = useAuth();

  // TODO: cuando existan los pasos de envío y revisión, irán antes de PaymentStep
  // y le pasarán los datos de envío que escriba el usuario.
  // De momento se usan los datos del usuario logueado.
  const shipping = { name: user.name, address: user.address };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <PaymentStep shipping={shipping} userId={user.id} />
    </div>
  );
};

// Vista protegida: si no hay sesión iniciada, ProtectedRoute redirige a /login.
export const CheckoutPage = () => {
  return (
    <ProtectedRoute>
      <CheckoutContent />
    </ProtectedRoute>
  );
};
