import { Button } from "../Button";

// Aviso de libros agotados tras revalidar el stock. No se ha cobrado nada.
// Permite retirar cada libro o ajustar su cantidad a lo que queda.
export const OutOfStockNotice = ({ problems, onAdjust, onRemove, onBackToCart }) => {
  return (
    <section
      role="alert"
      className="rounded-xl border border-accent bg-accent/10 p-5"
    >
      <h2 className="mb-1 flex items-center gap-2 font-bold text-accent">
        <i className="fa-solid fa-box-open" aria-hidden="true"></i>
        Algunos libros se han agotado
      </h2>
      <p className="mb-4 text-sm">
        Mientras completabas el pedido se han vendido unidades. <strong>No se ha cobrado nada.</strong>
      </p>

      {problems.length > 0 ? (
        <ul className="mb-4 space-y-3">
          {problems.map((problem) => (
            <li
              key={problem.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-background p-3"
            >
              <div>
                <p className="font-medium">{problem.title}</p>
                <p className="text-sm text-text-muted">
                  Pedías {problem.requested},{" "}
                  {problem.available === 0 ? "ya no queda ninguno" : `quedan ${problem.available}`}.
                </p>
              </div>
              <div className="flex gap-2">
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
        <p className="mb-4 text-sm font-medium text-primary">
          <i className="fa-solid fa-check mr-2" aria-hidden="true"></i>
          Carrito actualizado.
        </p>
      )}

      <Button onClick={onBackToCart}>Volver al carrito</Button>
    </section>
  );
};
