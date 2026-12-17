import { Button } from "../Button";
import { useCart } from "../../hooks";
import { OrderSummary } from "./OrderSummary";

// Paso 2 del checkout: revisar libros, cantidades y dirección antes de pagar.
export const OrderReview = ({ shipping, onEditShipping, onNext }) => {
  const { items, openCart } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="checkout-step">
      <h2 className="checkout-step__title">Revisa tu pedido</h2>
      <p className="checkout-step__lead">
        Comprueba los libros, las cantidades y la dirección antes de pagar.
      </p>

      <OrderSummary items={items} total={total} shipping={shipping} />

      <div className="order-review__actions">
        <div className="order-review__secondary-actions">
          <Button variant="secondary" onClick={onEditShipping}>
            <i className="fa-solid fa-pen" aria-hidden="true"></i>
            Editar dirección
          </Button>
          <Button variant="secondary" onClick={openCart} data-cart-toggle>
            <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Modificar carrito
          </Button>
        </div>
        <Button onClick={onNext}>
          Continuar al pago
          <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Button>
      </div>
    </section>
  );
};
