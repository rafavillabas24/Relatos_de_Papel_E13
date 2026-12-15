import { Link } from "react-router";
import { Button } from "../Button";
import { useCart } from "../../hooks/useCart";

export const BookCard = ({ id, title, author, price, imageUrl }) => {
  const { addToCart } = useCart();
  const book = { id, title, author, price, imageUrl };

  return (
    <div className="flex w-full flex-col rounded-lg p-4"> {/* envolver tarjeta en un div, para que link y button sean hermanos (para que no sean controles interactivos anidados) */}
      <Link
        to={`/books/${id}`}
        className="group flex w-full flex-col"
      >
        <img
          src={imageUrl}
          alt={`Portada de ${title}`}
          className="aspect-2/3 w-full rounded-md object-cover transition group-hover:scale-105 group-hover:brightness-90"
        />
        <h3 className="mt-3 line-clamp-1 text-lg font-bold text-text">
          {title}
        </h3>
        <p className="text-sm text-text/75">{author}</p>
        <p className="mt-1 text-md font-medium text-text">€{price}</p>
      </Link>

      <div className="mt-2 flex justify-end">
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