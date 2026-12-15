import { Button } from "../Button";

export const CartItem = ({
  title = "Book Title",
  author = "Author Name",
  price = 19.99,
  imageUrl = "https://placehold.co/64x96",
  quantity = 1,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const lineSubtotal = price * quantity;
  return (
    <div className="flex gap-3">
      <img src={imageUrl} className="h-24 w-16 rounded-md object-cover" />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="truncate text-base font-bold text-text">{title}</h3>
        <p className="text-sm text-text/75">{author}</p>
        <p className="font-medium text-text">{price.toFixed(2)} €</p>
        <p className="text-sm text-text/75">Subtotal: {lineSubtotal.toFixed(2)} €</p>

        <div className="mt-2 flex items-center gap-1">
          <Button variant="iconSm" onClick={onDecrease}>
            <i className="fa-solid fa-minus"></i>
          </Button>
          <span className="w-6 text-center text-sm">{quantity}</span>
          <Button variant="iconSm" aria-label="Añadir uno" onClick={onIncrease}>
            <i className="fa-solid fa-plus"></i>
          </Button>
          <div className="ml-auto">
            <Button variant="iconSm" aria-label="Eliminar" onClick={onRemove}>
              <i className="fa-solid fa-trash"></i>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
