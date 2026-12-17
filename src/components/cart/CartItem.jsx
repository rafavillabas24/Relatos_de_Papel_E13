import { BookCover } from "../books";
import { Button } from "../Button";

export const CartItem = ({
  title = "Book Title",
  author = "Author Name",
  price = 19.99,
  imageUrl = "https://placehold.co/64x96",
  quantity = 1,
  message,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const lineSubtotal = price * quantity;
  return (
    <div className="cart-item">
      <BookCover src={imageUrl} alt={title} className="cart-item__cover" />
      <div className="cart-item__body">
        <h3 className="cart-item__title">{title}</h3>
        <p className="cart-item__meta">{author}</p>
        <p className="cart-item__price">{price.toFixed(2)} €</p>
        <p className="cart-item__meta">Subtotal: {lineSubtotal.toFixed(2)} €</p>

        <div className="cart-item__controls">
          <Button variant="iconSm" onClick={onDecrease}>
            <i className="fa-solid fa-minus"></i>
          </Button>
          <span className="cart-item__qty">{quantity}</span>
          <Button variant="iconSm" aria-label="Añadir uno" onClick={onIncrease}>
            <i className="fa-solid fa-plus"></i>
          </Button>
          <div className="cart-item__remove">
            <Button variant="iconSm" aria-label="Eliminar" onClick={onRemove}>
              <i className="fa-solid fa-trash"></i>
            </Button>
          </div>
        </div>
        {message && (
          <div className="alert alert--compact cart-item__alert" role="alert">
            <i
              className="fa-solid fa-circle-exclamation alert__icon"
              aria-hidden="true"
            ></i>
            <p className="cart-item__alert-text">{message}</p>
          </div>
        )}
      </div>
    </div>
  );
};
