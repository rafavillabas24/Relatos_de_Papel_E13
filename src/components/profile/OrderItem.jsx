const statusStyles = {
  Entregado: "bg-primary/15 text-primary",
  "En camino": "bg-secondary/30 text-text",
  Cancelado: "bg-accent/15 text-accent",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const OrderItem = ({ id, date, status, items, total }) => {
  return (
    <article className="rounded-xl border border-border bg-background p-4 transition hover:shadow-md">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-bold">Pedido {id}</h3>
          <p className="text-sm text-text-muted">{formatDate(date)}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status] ?? "bg-surface"}`}
        >
          {status}
        </span>
      </header>

      <ul className="mt-4 space-y-3">
        {items.map(({ book, quantity }) => (
          <li key={book.id} className="flex items-center gap-3">
            <img
              src={book.imageUrl}
              alt={`Portada de ${book.title}`}
              className="h-14 w-10 shrink-0 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{book.title}</p>
              <p className="truncate text-xs text-text-muted">{book.author}</p>
            </div>
            <p className="shrink-0 text-sm text-text-muted">
              {quantity} × {book.price.toFixed(2)} €
            </p>
          </li>
        ))}
      </ul>

      <footer className="mt-4 flex justify-between border-t border-border pt-3">
        <span className="text-sm text-text-muted">Total</span>
        <span className="font-bold">{total.toFixed(2)} €</span>
      </footer>
    </article>
  );
};
