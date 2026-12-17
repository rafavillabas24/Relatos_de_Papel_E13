import { Button } from "../Button";

// Último paso antes de cobrar: el usuario confirma (SÍ) o cancela (NO) el pago.
export const ConfirmPaymentDialog = ({ amount, paymentText, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-text/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-payment-title"
        className="w-full max-w-sm rounded-xl bg-background p-6 shadow-xl transition-all duration-200 starting:scale-95 starting:opacity-0"
      >
        <h2 id="confirm-payment-title" className="mb-2 text-lg font-bold">
          ¿Confirmas el pago?
        </h2>
        <p className="mb-6 text-text-muted">
          Se cobrarán <strong className="text-text">{amount.toFixed(2)} €</strong> con{" "}
          {paymentText}.
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel}>
            No, cancelar
          </Button>
          <Button onClick={onConfirm} autoFocus>
            Sí, pagar
          </Button>
        </div>
      </div>
    </div>
  );
};
