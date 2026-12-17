// Indicador de progreso del checkout: 1 Envío · 2 Revisión · 3 Pago.
const CHECKOUT_STEPS = [
  { id: "shipping", label: "Envío" },
  { id: "review", label: "Revisión" },
  { id: "payment", label: "Pago" },
];

export const CheckoutSteps = ({ currentStep }) => {
  const currentIndex = CHECKOUT_STEPS.findIndex((step) => step.id === currentStep);

  return (
    <ol className="mb-8 flex items-center gap-2 text-sm sm:gap-4" aria-label="Progreso del pedido">
      {CHECKOUT_STEPS.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <li key={step.id} className="flex items-center gap-2 sm:gap-4">
            <span
              aria-current={isCurrent ? "step" : undefined}
              className={`flex items-center gap-2 font-medium ${
                isCurrent ? "text-primary" : isDone ? "text-text" : "text-text-muted"
              }`}
            >
              <span
                className={`grid size-8 place-items-center rounded-full border-2 ${
                  isCurrent
                    ? "border-primary bg-primary text-white"
                    : isDone
                      ? "border-primary text-primary"
                      : "border-border"
                }`}
              >
                {isDone ? <i className="fa-solid fa-check" aria-hidden="true"></i> : index + 1}
              </span>
              {step.label}
            </span>
            {index < CHECKOUT_STEPS.length - 1 && (
              <span className="h-px w-6 bg-border sm:w-12" aria-hidden="true"></span>
            )}
          </li>
        );
      })}
    </ol>
  );
};
