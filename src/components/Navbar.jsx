import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link, useNavigate } from "react-router";
import logo from "../assets/logo.jpg";
import { useCart } from "../hooks/useCart";

export const Navbar = () => {
  const { toggleCart, items } = useCart();
  const navigate = useNavigate();

  const cartItemCount = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <nav className="navbar">
      <Link className="navbar__brand" to="/">
        <img src={logo} alt="Relatos de Papel" className="navbar__logo" />
      </Link>

      <SearchBar
        onSearch={(query) =>
          navigate(//encodeURIComponent: Prepara la URL para la búsqueda, codificando caracteres especiales
            query ? `/catalogo?titulo=${encodeURIComponent(query)}` : "/catalogo",
          )
        }
      />

      <div className="navbar__actions">
        <Button variant="icon" aria-label="Perfil">
          <i className="fa-solid fa-user"></i>
        </Button>

        <div className="navbar__cart">
          <Button
            variant="icon"
            aria-label={`Carrito, ${cartItemCount} ${
              cartItemCount === 1 ? "artículo" : "artículos"
            }`}
            data-cart-toggle
            onClick={toggleCart}
          >
            <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
          </Button>
          {cartItemCount > 0 && (
            <span className="navbar__badge" aria-hidden="true">
              {cartItemCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};
