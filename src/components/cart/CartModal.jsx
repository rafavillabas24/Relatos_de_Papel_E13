import { Link } from "react-router";
import { CartItem } from "./CartItem";
import { Modal } from "../Modal";
import { useCart } from "../../hooks";

export const CartModal = ({ isOpen, onClose }) => {
  const { items, addToCart, removeFromCart, decreaseQuantity, cartMessages } =
    useCart();

  const cartTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Carrito"
      // Botones de "añadir al carrito": el modal sigue abierto y solo se actualiza
      ignoreSelector="[data-cart-toggle], [data-keep-cart-open]"
      className="cart-modal"
    >
      {items.length === 0 ? (
        <div className="cart-modal__empty">
          <i
            className="fa-solid fa-cart-shopping cart-modal__empty-icon"
            aria-hidden="true"
          ></i>
          <p>Tu carrito está vacío.</p>
          <p className="cart-modal__empty-count">(0 artículos)</p>
        </div>
      ) : (
        <>
          <div className="cart-modal__items">
            {items.map((book) => (
              <CartItem
                key={book.id}
                title={book.title}
                author={book.author}
                price={book.price}
                imageUrl={book.imageUrl}
                quantity={book.quantity}
                message={cartMessages[book.id]}
                onIncrease={() => addToCart(book)}
                onDecrease={() => decreaseQuantity(book.id)}
                onRemove={() => removeFromCart(book.id)}
              />
            ))}
          </div>

          <div className="cart-modal__row">
            <span>Gastos de envío</span>
            <span>Gratis</span>
          </div>

          <div className="cart-modal__row cart-modal__row--total">
            <span>Total</span>
            <span>{cartTotal.toFixed(2)} €</span>
          </div>

          <Link
            to="/checkout"
            onClick={onClose}
            className="cart-modal__checkout group"
          >
            Comenzar pedido
            <i
              className="fa-solid fa-arrow-right cart-modal__checkout-icon"
              aria-hidden="true"
            ></i>
          </Link>
        </>
      )}
    </Modal>
  );
};
