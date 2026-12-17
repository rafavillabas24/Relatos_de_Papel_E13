// Modificador de .order-card__status (App.css) según el estado del pedido
const statusModifiers = {
  Entregado: "order-card__status--delivered",
  "En camino": "order-card__status--shipping",
  Cancelado: "order-card__status--cancelled",
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const OrderItem = ({ id, date, status, items, total }) => {
  return (
    <article className="order-card">
      <header className="order-card__header">
        <div>
          <h3 className="order-card__id">Pedido {id}</h3>
          <p className="order-card__muted">{formatDate(date)}</p>
        </div>
        <span
          className={`order-card__status ${statusModifiers[status] ?? ""}`}
        >
          {status}
        </span>
      </header>

      <ul className="order-card__items">
        {items.map(({ book, quantity }) => (
          <li key={book.id} className="order-card__line">
            <img
              src={book.imageUrl}
              alt={`Portada de ${book.title}`}
              className="order-card__thumb"
            />
            <div className="order-card__book">
              <p className="order-card__book-title">{book.title}</p>
              <p className="order-card__book-author">{book.author}</p>
            </div>
            <p className="order-card__qty">
              {quantity} × {book.price.toFixed(2)} €
            </p>
          </li>
        ))}
      </ul>

      <footer className="order-card__footer">
        <span className="order-card__muted">Total</span>
        <span className="order-card__total">{total.toFixed(2)} €</span>
      </footer>
    </article>
  );
};
