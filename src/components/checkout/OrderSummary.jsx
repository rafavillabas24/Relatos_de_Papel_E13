// Resumen final del pedido: libros, cantidades, envío y total.
// Componente presentacional: solo pinta lo que recibe por props.
export const OrderSummary = ({ items, total, shipping }) => {
  return (
    <section className="order-summary">
      <h2 className="order-summary__title">Resumen del pedido</h2>

      <ul className="order-summary__items">
        {items.map((item) => (
          <li key={item.id} className="order-summary__item">
            <img
              src={item.imageUrl}
              alt=""
              className="order-summary__thumb"
            />
            <div className="order-summary__book">
              <p className="order-summary__book-title">{item.title}</p>
              <p className="order-summary__book-meta">
                {item.quantity} × {item.price.toFixed(2)} €
              </p>
            </div>
            <span className="order-summary__line-total">
              {(item.price * item.quantity).toFixed(2)} €
            </span>
          </li>
        ))}
      </ul>

      <div className="order-summary__row">
        <span>Gastos de envío</span>
        <span>Gratis</span>
      </div>
      <div className="order-summary__row order-summary__row--total">
        <span>Total</span>
        <span>{total.toFixed(2)} €</span>
      </div>

      <div className="order-summary__shipping">
        <p className="order-summary__shipping-title">
          <i className="fa-solid fa-truck order-summary__shipping-icon" aria-hidden="true"></i>
          Envío a
        </p>
        {shipping ? (
          <p className="order-summary__shipping-text">
            {shipping.fullName}
            <br />
            {shipping.street}
            <br />
            {shipping.postalCode} {shipping.city}
            <br />
            Tel. {shipping.phone}
          </p>
        ) : (
          <p className="order-summary__shipping-text">Pendiente del paso de envío.</p>
        )}
      </div>
    </section>
  );
};
