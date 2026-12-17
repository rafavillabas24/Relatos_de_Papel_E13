import { Link } from "react-router";

// Pantalla final: el pago se ha autorizado y el pedido está creado.
export const OrderConfirmed = ({ order }) => {
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-border bg-surface p-8 text-center">
      <i
        className="fa-solid fa-circle-check mb-4 text-6xl text-primary"
        aria-hidden="true"
      ></i>
      <h1 className="mb-2 font-serif text-3xl font-black">¡Pedido confirmado!</h1>
      <p className="mb-6 text-text-muted">
        Gracias por tu compra. Prepararemos tu pedido lo antes posible.
      </p>

      <dl className="mb-6 space-y-2 rounded-lg bg-background p-4 text-left text-sm">
        <div className="flex justify-between">
          <dt className="text-text-muted">Nº de pedido</dt>
          <dd className="font-bold">{order.id}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text-muted">Pagado con</dt>
          <dd>{order.paymentMethod}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text-muted">Total</dt>
          <dd className="font-bold">{order.total.toFixed(2)} €</dd>
        </div>
      </dl>

      <Link
        to="/catalogo"
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Seguir comprando
      </Link>
    </section>
  );
};
