import { useState } from "react";
import { Link } from "react-router";
import { ProtectedRoute } from "../components/auth";
import { CheckoutSteps } from "../components/checkout/CheckoutSteps";
import { ShippingForm } from "../components/checkout/ShippingForm";
import { OrderReview } from "../components/checkout/OrderReview";
import { PaymentStep } from "../components/checkout/PaymentStep";
import { getInitialShipping } from "../components/checkout/shippingFields";
import { useAuth, useCart } from "../hooks";

// Dirige el proceso de compra: 1) envío → 2) revisión → 3) pago.
const CheckoutContent = () => {
  const { user } = useAuth();
  const { items } = useCart();

  const [step, setStep] = useState("shipping");
  // La dirección vive aquí (y no en ShippingForm) para no perderla al cambiar de paso.
  const [shipping, setShipping] = useState(null);

  const goTo = (nextStep) => {
    setStep(nextStep);
    window.scrollTo({ top: 0 });
  };

  const handleShippingDone = (shippingData) => {
    setShipping(shippingData);
    goTo("review");
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-md px-6 py-16 text-center text-text-muted">
        <i className="fa-solid fa-cart-shopping mb-3 text-5xl" aria-hidden="true"></i>
        <p className="mb-4">Tu carrito está vacío.</p>
        <Link to="/catalog" className="font-semibold text-primary hover:underline">
          Ir al catálogo
        </Link>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <CheckoutSteps currentStep={step} />

      {step === "shipping" && (
        <ShippingForm
          initialValues={shipping ?? getInitialShipping(user)}
          onNext={handleShippingDone}
        />
      )}

      {step === "review" && (
        <OrderReview
          shipping={shipping}
          onEditShipping={() => goTo("shipping")}
          onNext={() => goTo("payment")}
        />
      )}

      {step === "payment" && (
        <PaymentStep shipping={shipping} userId={user.id} onBack={() => goTo("review")} />
      )}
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
