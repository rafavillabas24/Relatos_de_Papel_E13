import { Button } from "../Button";

// Aviso de libros agotados tras revalidar el stock. No se ha cobrado nada.
// Permite retirar cada libro o ajustar su cantidad a lo que queda.
export const OutOfStockNotice = ({ problems, onAdjust, onRemove, onBackToCart }) => {
  return (
    <section
      role="alert"
      className="stock-notice"
    >
      <h2 className="stock-notice__title">
        <i className="fa-solid fa-box-open" aria-hidden="true"></i>
        Algunos libros se han agotado
      </h2>
      <p className="stock-notice__text">
        Mientras completabas el pedido se han vendido unidades. <strong>No se ha cobrado nada.</strong>
      </p>

      {problems.length > 0 ? (
        <ul className="stock-notice__items">
          {problems.map((problem) => (
            <li
              key={problem.id}
              className="stock-notice__item"
            >
              <div>
                <p className="stock-notice__book-title">{problem.title}</p>
                <p className="stock-notice__book-meta">
                  Pedías {problem.requested},{" "}
                  {problem.available === 0 ? "ya no queda ninguno" : `quedan ${problem.available}`}.
                </p>
              </div>
              <div className="stock-notice__actions">
                {problem.available > 0 && (
                  <Button variant="secondary" onClick={() => onAdjust(problem)}>
                    Ajustar a {problem.available}
                  </Button>
                )}
                <Button variant="text" onClick={() => onRemove(problem)}>
                  Retirar
                </Button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="stock-notice__success">
          <i className="fa-solid fa-check stock-notice__success-icon" aria-hidden="true"></i>
          Carrito actualizado.
        </p>
      )}

      <Button onClick={onBackToCart}>Volver al carrito</Button>
    </section>
  );
};
