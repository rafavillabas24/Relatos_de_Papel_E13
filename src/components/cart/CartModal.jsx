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
      ignoreSelector="[data-cart-toggle]"
      className="w-85"
    >
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-text/50">
          <i
            className="fa-solid fa-cart-shopping text-5xl"
            aria-hidden="true"
          ></i>
          <p>Tu carrito está vacío.</p>
          <p className="text-sm">(0 artículos)</p>
        </div>
      ) : (
        <>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-2">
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

          <div className="mt-4 flex justify-between border-t border-text/15 pt-3">
            <span>Gastos de envío</span>
            <span>Gratis</span>
          </div>

          <div className="mt-4 flex justify-between border-t border-text/15 pt-3 font-bold">
            <span>Total</span>
            <span>{cartTotal.toFixed(2)} €</span>
          </div>

          <Link
            to="/checkout"
            onClick={onClose}
            className="group mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary-hover hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Comenzar pedido
            <i
              className="fa-solid fa-arrow-right transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            ></i>
          </Link>
        </>
      )}
    </Modal>
  );
};
