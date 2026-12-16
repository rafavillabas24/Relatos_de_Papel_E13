import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { Button } from "../components/Button";
import { BookCover } from "../components/books/BookCover";
import { useBooks } from "../hooks/useBooks";
import { useCart } from "../hooks/useCart";

export const BookDetailPage = () => {
  const { id } = useParams(); // obtenemos el id del libro desde la URL
  const { books, loading } = useBooks();
  const book = books.find((item) => item.id === Number(id));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 rounded-full border-4 border-gray-300 border-t-primary animate-spin" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex flex-col items-start gap-4 page-px py-12">
        <h1 className="text-3xl font-serif">Libro no encontrado</h1>
        <Link to="/catalogo" className="text-primary underline">
          Ir al catálogo
        </Link>
      </div>
    );
  }

  // key: al pasar de un libro a otro se reinicia la cantidad
  return <BookDetail key={book.id} book={book} />;
};

const BookDetail = ({ book }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, addToCart, cartMessages } = useCart();

  const [quantity, setQuantity] = useState(1);

  const inCart = items.find((item) => item.id === book.id)?.quantity ?? 0;
  const available = Math.max(book.stock - inCart, 0); // lo que aún se puede añadir
  const isSoldOut = book.stock <= 0;

  const stockText =
    isSoldOut
      ? "Agotado (0 unidades)"
      : book.stock <= 5
        ? `Últimas ${book.stock} unidades · envío en 24-48 h`
        : "En stock · envío en 24-48 h";

  // Si se entró directamente a la URL no hay página anterior: se va al catálogo
  const goBack = () =>
    location.key === "default" ? navigate("/catalogo") : navigate(-1);

  // Añade la cantidad elegida y abre el CartModal con el carrito actualizado
  const handleAddToCart = () => {
    const added = addToCart(book, quantity);
    if (added) setQuantity(1);
  };

  return (
    <div className="flex flex-col gap-6 page-px py-12">
      <button
        type="button"
        onClick={goBack}
        className="self-start cursor-pointer text-sm text-text underline underline-offset-2 hover:text-primary"
      >
        <i className="fa-solid fa-chevron-left mr-1 text-xs" aria-hidden="true"></i>
        Volver a los resultados
      </button>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[14rem_1fr]">
        {/* Portada */}
        <BookCover
          src={book.imageUrl}
          alt={`Portada de ${book.title}`}
          loading="eager"
          className="w-56 self-start"
        />

        {/* Información y compra */}
        <section className="flex flex-col gap-5">
          <div>
            <h1 className="text-3xl sm:text-4xl font-serif text-text">
              {book.title}
            </h1>
            <p className="mt-1 text-lg text-text/75">{book.author}</p>
            <p className="mt-1 text-sm text-text-muted">
              {book.genre} · {book.publisher}
              {book.isbn && ` · ISBN ${book.isbn}`}
            </p>
          </div>

          <p className="text-2xl font-bold text-text">
            {book.price.toFixed(2)} €
          </p>

          <p className="max-w-prose text-text/85">{book.description}</p>

          <p
            className={`text-sm font-medium ${isSoldOut ? "text-accent" : "text-primary"}`}
          >
            {stockText}
          </p>

          {isSoldOut ? (
            <>
              {/* Libro agotado: aviso y botón deshabilitado */}
              <div
                role="status"
                className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/10 px-4 py-3"
              >
                <i
                  className="fa-solid fa-circle-exclamation mt-1 text-accent"
                  aria-hidden="true"
                ></i>
                <div>
                  <p className="font-bold">Este libro está agotado</p>
                  <p className="text-sm text-text/85">
                    No se puede añadir al carrito. Vuelve a consultarlo más tarde.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="w-full sm:w-64 cursor-not-allowed rounded-lg border border-border px-4 py-3 font-medium text-text-muted"
              >
                Agotado
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <span className="text-sm text-text-muted">Cantidad</span>
                <Button
                  variant="iconSm"
                  aria-label="Quitar uno"
                  onClick={() => setQuantity((q) => q - 1)}
                  disabled={quantity <= 1}
                  className="border border-border"
                >
                  <i className="fa-solid fa-minus" aria-hidden="true"></i>
                </Button>
                <span className="w-6 text-center font-bold" aria-live="polite">
                  {quantity}
                </span>
                <Button
                  variant="iconSm"
                  aria-label="Añadir uno"
                  onClick={() => setQuantity((q) => q + 1)}
                  disabled={quantity >= available}
                  className="border border-border"
                >
                  <i className="fa-solid fa-plus" aria-hidden="true"></i>
                </Button>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={available <= 0}
                className="w-full sm:w-64 py-3 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
                {available <= 0
                  ? "Ya tienes todo el stock"
                  : "Añadir al carrito"}
              </Button>
            </>
          )}

          {cartMessages[book.id] && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-sm sm:w-fit"
            >
              <i
                className="fa-solid fa-circle-exclamation text-accent"
                aria-hidden="true"
              ></i>
              {cartMessages[book.id]}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};
