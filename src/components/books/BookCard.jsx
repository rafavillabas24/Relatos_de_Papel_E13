import { Link } from "react-router";
import { Button } from "../Button";
import { useCart } from "../../hooks/useCart";

export const BookCard = ({ id, title, author, price, imageUrl }) => {
  const { addToCart } = useCart();
  const book = { id, title, author, price, imageUrl };

  return (
    <div className="book-card">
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
        <Button
          variant="iconSm"
          aria-label={`Añadir ${title} al carrito`}
          title="Añadir al carrito"
          onClick={() => addToCart(book)}
        >
          <i className="fa-solid fa-cart-plus" aria-hidden="true"></i>
        </Button>
      </div>
    </div>
  );
};
