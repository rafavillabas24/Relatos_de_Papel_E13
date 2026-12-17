// Resumen final del pedido: libros, cantidades, envío y total.
// Componente presentacional: solo pinta lo que recibe por props.
export const OrderSummary = ({ items, total, shipping }) => {
  return (
    <section className="rounded-xl border border-border bg-surface p-5">
      <h2 className="mb-4 text-lg font-bold">Resumen del pedido</h2>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <img
              src={item.imageUrl}
              alt=""
              className="h-16 w-11 shrink-0 rounded object-cover shadow-sm"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium">{item.title}</p>
              <p className="text-sm text-text-muted">
                {item.quantity} × {item.price.toFixed(2)} €
              </p>
            </div>
            <span className="font-medium">
              {(item.price * item.quantity).toFixed(2)} €
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-between border-t border-text/15 pt-3">
        <span>Gastos de envío</span>
        <span>Gratis</span>
      </div>
      <div className="mt-3 flex justify-between border-t border-text/15 pt-3 text-lg font-bold">
        <span>Total</span>
        <span>{total.toFixed(2)} €</span>
      </div>

      <div className="mt-5 rounded-lg bg-background p-3 text-sm">
        <p className="mb-1 font-medium">
          <i className="fa-solid fa-truck mr-2 text-primary" aria-hidden="true"></i>
          Envío a
        </p>
        {shipping ? (
          <p className="text-text-muted">
            {shipping.fullName}
            <br />
            {shipping.street}
            <br />
            {shipping.postalCode} {shipping.city}
            <br />
            Tel. {shipping.phone}
          </p>
        ) : (
          <p className="text-text-muted">Pendiente del paso de envío.</p>
        )}
      </div>
    </section>
  );
};
