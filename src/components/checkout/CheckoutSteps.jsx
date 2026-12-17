// Indicador de progreso del checkout: 1 Envío · 2 Revisión · 3 Pago.
const CHECKOUT_STEPS = [
  { id: "shipping", label: "Envío" },
  { id: "review", label: "Revisión" },
  { id: "payment", label: "Pago" },
];

export const CheckoutSteps = ({ currentStep }) => {
  const currentIndex = CHECKOUT_STEPS.findIndex((step) => step.id === currentStep);

  return (
    <ol className="checkout-steps" aria-label="Progreso del pedido">
      {CHECKOUT_STEPS.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <li key={step.id} className="checkout-steps__item">
            <span
              aria-current={isCurrent ? "step" : undefined}
              className={`checkout-steps__step ${
                isCurrent
                  ? "checkout-steps__step--current"
                  : isDone
                    ? "checkout-steps__step--done"
                    : ""
              }`}
            >
              <span
                className={`checkout-steps__number ${
                  isCurrent
                    ? "checkout-steps__number--current"
                    : isDone
                      ? "checkout-steps__number--done"
                      : ""
                }`}
              >
                {isDone ? <i className="fa-solid fa-check" aria-hidden="true"></i> : index + 1}
              </span>
              {step.label}
            </span>
            {index < CHECKOUT_STEPS.length - 1 && (
              <span className="checkout-steps__separator" aria-hidden="true"></span>
            )}
          </li>
        );
      })}
    </ol>
  );
};
