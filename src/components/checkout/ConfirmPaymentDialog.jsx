import { Button } from "../Button";

// Último paso antes de cobrar: el usuario confirma (SÍ) o cancela (NO) el pago.
export const ConfirmPaymentDialog = ({ amount, paymentText, onConfirm, onCancel }) => {
  return (
    <div className="confirm-dialog__backdrop">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-payment-title"
        className="confirm-dialog"
      >
        <h2 id="confirm-payment-title" className="confirm-dialog__title">
          ¿Confirmas el pago?
        </h2>
        <p className="confirm-dialog__text">
          Se cobrarán <strong className="confirm-dialog__amount">{amount.toFixed(2)} €</strong> con{" "}
          {paymentText}.
        </p>
        <div className="confirm-dialog__actions">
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
