import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useForm } from "../../hooks/useForm";
import { AlertMessage } from "../auth/AlertMessage";
import { Button } from "../Button";
import { OrderSummary } from "./OrderSummary";
import { PaymentMethodForm } from "./PaymentMethodForm";
import { ConfirmPaymentDialog } from "./ConfirmPaymentDialog";
import { OutOfStockNotice } from "./OutOfStockNotice";
import { describePayment, validatePayment } from "./paymentMethods";
import { checkStock, chargePayment, createOrder } from "../../services/paymentService";

// Fase 4 · Pago. Cada valor de `status` es una caja del diagrama:
//   "form"           → Elegir método e introducir datos
//   "confirming"     → ¿Confirma el pago?
//   "cancelled"      → Cancelar compra: no se cobra y el carrito se conserva
//   "checking-stock" → Revalidar stock justo antes de cobrar
//   "out-of-stock"   → Avisar de libro agotado (retirar o ajustar), sin cobrar
//   "charging"       → Enviar el cobro a la pasarela de pago
//   "rejected"       → Pago rechazado: no se crea pedido ni se descuenta stock
// Pago autorizado → pedido confirmado. Según el enunciado: window.alert,
// vaciar el carrito y redirigir a la página principal (en este orden).
const EMPTY_PAYMENT_DATA = {
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  phone: "",
  paypalEmail: "",
};

const PROCESSING_TEXT = {
  "checking-stock": "Comprobando stock…",
  charging: "Procesando el pago…",
};

export const PaymentStep = ({ shipping, userId = null }) => {
  const { items, updateQuantity, removeFromCart, clearCart, openCart } = useCart();
  const { values, handleChange, reset } = useForm(EMPTY_PAYMENT_DATA);
  const navigate = useNavigate();

  const [status, setStatus] = useState("form");
  const [methodId, setMethodId] = useState("card");
  const [errors, setErrors] = useState({});
  const [stockProblems, setStockProblems] = useState([]);
  const [rejectionReason, setRejectionReason] = useState("");

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const isProcessing = status in PROCESSING_TEXT;

  const handleMethodChange = (newMethodId) => {
    setMethodId(newMethodId);
    setErrors({});
  };

  // Elegir método → validar datos → ¿Confirma el pago?
  const handleSubmit = (event) => {
    event.preventDefault();
    const formErrors = validatePayment(methodId, values);
    setErrors(formErrors);
    if (Object.keys(formErrors).length === 0) {
      setStatus("confirming");
    }
  };

  // ¿Confirma el pago? → NO
  const handleCancel = () => setStatus("cancelled");

  // ¿Confirma el pago? → SÍ: revalidar stock → cobrar → ¿autorizado?
  const handleConfirm = async () => {
    setStatus("checking-stock");
    const problems = await checkStock(items);
    if (problems.length > 0) {
      setStockProblems(problems);
      setStatus("out-of-stock");
      return;
    }

    setStatus("charging");
    const payment = await chargePayment({ method: methodId, details: values, amount: total });
    if (!payment.authorized) {
      setRejectionReason(payment.reason);
      setStatus("rejected");
      return;
    }

    const newOrder = await createOrder({
      userId,
      items,
      total,
      method: describePayment(methodId, values),
      shipping,
      transactionId: payment.transactionId,
    });
    reset(); // borra los datos de pago de la memoria

    // Pago satisfactorio (enunciado): 1) alerta, 2) vaciar carrito, 3) ir a la página principal.
    window.alert(
      `¡Pedido realizado!\n\nNº de pedido: ${newOrder.id}\nTotal: ${total.toFixed(2)} €`,
    );
    clearCart();
    navigate("/home");
  };

  const handleBackToCart = () => {
    setStatus("form");
    setStockProblems([]);
    openCart();
  };

  const handleAdjust = (problem) => {
    updateQuantity(problem.id, problem.available);
    setStockProblems((current) => current.filter((p) => p.id !== problem.id));
  };

  const handleRemove = (problem) => {
    removeFromCart(problem.id);
    setStockProblems((current) => current.filter((p) => p.id !== problem.id));
  };

  // ---------- Qué se dibuja según el estado ----------

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-md py-10 text-center text-text-muted">
        <i className="fa-solid fa-cart-shopping mb-3 text-5xl" aria-hidden="true"></i>
        <p className="mb-4">Tu carrito está vacío.</p>
        <Link to="/catalog"className="font-semibold text-primary hover:underline">
          Ir al catálogo
        </Link>
      </section>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_380px] md:gap-12">
      <div className="space-y-5">
        <h2 className="font-serif text-2xl font-black">Pago</h2>

        {status === "rejected" && (
          <AlertMessage title="Pago rechazado">
            {rejectionReason} No se ha creado el pedido ni se ha cobrado nada.
            Revisa los datos o prueba con otro método.
          </AlertMessage>
        )}

        {status === "cancelled" ? (
          <section className="rounded-xl border border-border bg-surface p-5">
            <h3 className="mb-1 font-bold">Compra cancelada</h3>
            <p className="mb-4 text-sm text-text-muted">
              No se ha cobrado nada y tu carrito se conserva.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleBackToCart}>Volver al carrito</Button>
              <Button variant="text" onClick={() => setStatus("form")}>
                Seguir con el pago
              </Button>
            </div>
          </section>
        ) : status === "out-of-stock" ? (
          <OutOfStockNotice
            problems={stockProblems}
            onAdjust={handleAdjust}
            onRemove={handleRemove}
            onBackToCart={handleBackToCart}
          />
        ) : (
          <PaymentMethodForm
            methodId={methodId}
            onMethodChange={handleMethodChange}
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isProcessing={isProcessing}
            processingText={PROCESSING_TEXT[status]}
          />
        )}
      </div>

      <aside className="md:sticky md:top-6 md:self-start">
        <OrderSummary items={items} total={total} shipping={shipping} />
      </aside>

      {status === "confirming" && (
        <ConfirmPaymentDialog
          amount={total}
          paymentText={describePayment(methodId, values)}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}
    </div>
  );
};
