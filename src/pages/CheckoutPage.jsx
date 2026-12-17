import { PaymentStep } from "../components/checkout/PaymentStep";
import { useAuth } from "../hooks/useAuth";

export const CheckoutPage = () => {
  const { user } = useAuth();

  // TODO: cuando existan los pasos de identificación, envío y revisión,
  // irán antes de PaymentStep y le pasarán los datos de envío reales.
  // De momento se usan los datos del usuario logueado (si lo hay).
  const shipping = user ? { name: user.name, address: user.address } : null;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <PaymentStep shipping={shipping} userId={user?.id ?? null} />
    </div>
  );
};
