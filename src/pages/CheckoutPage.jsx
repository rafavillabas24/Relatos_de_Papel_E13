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
      <section className="checkout-empty">
        <i className="fa-solid fa-cart-shopping checkout-empty__icon" aria-hidden="true"></i>
        <p className="checkout-empty__text">Tu carrito está vacío.</p>
        <Link to="/catalog" className="checkout-empty__link">
          Ir al catálogo
        </Link>
      </section>
    );
  }

  return (
    <div className="checkout">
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
