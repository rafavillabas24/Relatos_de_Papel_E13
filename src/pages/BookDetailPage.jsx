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
      <div className="page-loader">
        <div className="spinner" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="not-found">
        <h1 className="page-title">Libro no encontrado</h1>
        <Link to="/catalogo" className="link">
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
    <div className="book-detail">
      <button
        type="button"
        onClick={goBack}
        className="book-detail__back"
      >
        <i className="fa-solid fa-chevron-left book-detail__back-icon" aria-hidden="true"></i>
        Volver a los resultados
      </button>

      <div className="book-detail__layout">
        {/* Portada */}
        <BookCover
          src={book.imageUrl}
          alt={`Portada de ${book.title}`}
          loading="eager"
          className="book-detail__cover"
        />

        {/* Información y compra */}
        <section className="book-detail__info">
          <div>
            <h1 className="page-title page-title--lg">
              {book.title}
            </h1>
            <p className="book-detail__author">{book.author}</p>
            <p className="book-detail__meta">
              {book.genre} · {book.publisher}
              {book.isbn && ` · ISBN ${book.isbn}`}
            </p>
          </div>

          <p className="book-detail__price">
            {book.price.toFixed(2)} €
          </p>

          <p className="book-detail__description">{book.description}</p>

          <p
            className={`book-detail__stock ${isSoldOut ? "book-detail__stock--sold-out" : ""}`}
          >
            {stockText}
          </p>

          {isSoldOut ? (
            <>
              {/* Libro agotado: aviso y botón deshabilitado */}
              <div
                role="status"
                className="alert"
              >
                <i
                  className="fa-solid fa-circle-exclamation alert__icon"
                  aria-hidden="true"
                ></i>
                <div>
                  <p className="book-detail__alert-title">Este libro está agotado</p>
                  <p className="book-detail__alert-text">
                    No se puede añadir al carrito. Vuelve a consultarlo más tarde.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="book-detail__sold-out-btn"
              >
                Agotado
              </button>
            </>
          ) : (
            <>
              <div className="book-detail__qty">
                <span className="book-detail__qty-label">Cantidad</span>
                <Button
                  variant="iconSm"
                  aria-label="Quitar uno"
                  onClick={() => setQuantity((q) => q - 1)}
                  disabled={quantity <= 1}
                  className="book-detail__qty-btn"
                >
                  <i className="fa-solid fa-minus" aria-hidden="true"></i>
                </Button>
                <span className="book-detail__qty-value" aria-live="polite">
                  {quantity}
                </span>
                <Button
                  variant="iconSm"
                  aria-label="Añadir uno"
                  onClick={() => setQuantity((q) => q + 1)}
                  disabled={quantity >= available}
                  className="book-detail__qty-btn"
                >
                  <i className="fa-solid fa-plus" aria-hidden="true"></i>
                </Button>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={available <= 0}
                className="book-detail__cta"
                data-keep-cart-open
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
              className="alert alert--compact book-detail__cart-alert"
            >
              <i
                className="fa-solid fa-circle-exclamation alert__icon"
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
