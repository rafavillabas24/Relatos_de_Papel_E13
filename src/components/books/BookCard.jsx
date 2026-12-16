import { Link } from "react-router";
// El enunciado solo permite añadir al carrito desde la vista del libro (BookDetailPage),
// así que el botón de añadir al carrito de la tarjeta queda desactivado (comentado).
// import { Button } from "../Button";
// import { useCart } from "../../hooks/useCart";

export const BookCard = ({ id, title, author, price, imageUrl, stock }) => {
  // El enunciado solo permite añadir al carrito desde la vista del libro.
  // const { addToCart } = useCart();
  // const book = { id, title, author, price, imageUrl, stock };
  const isSoldOut = stock <= 0;

  return (
    <div className={`book-card ${isSoldOut ? "book-card--sold-out" : ""}`}>
      {/* envolver tarjeta en un div, para que link y button sean hermanos (para que no sean controles interactivos anidados) */}
      <Link to={`/books/${id}`} className="book-card__link group">
        <img
          src={imageUrl}
          alt={`Portada de ${title}`}
          className="book-card__img"
        />
        <h3 className="book-card__title">{title}</h3>
        <p className="book-card__author">{author}</p>
        <p className="book-card__price">€{price}</p>
      </Link>
      <div className="book-card__actions">
        {isSoldOut && <span className="book-card__sold-out">Agotado</span>}
        {/* El enunciado solo permite añadir al carrito desde la vista del libro.
        <Button
          variant="iconSm"
          aria-label={
            isSoldOut ? `${title} está agotado` : `Añadir ${title} al carrito`
          }
          title={isSoldOut ? "Agotado" : "Añadir al carrito"}
          disabled={isSoldOut}
          onClick={() => addToCart(book)}
          className="book-card__cart-btn"
          data-keep-cart-open
        >
          <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
        </Button>
        */}
      </div>
    </div>
  );
};
