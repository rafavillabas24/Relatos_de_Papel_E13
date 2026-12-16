import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link, useNavigate, useSearchParams } from "react-router";
import logo from "../assets/logo.jpg";
import { useCart, useAuth } from "../hooks";
import { LoginButton } from "./auth/LoginButton";
import { ProfileButton } from "./profile/ProfileButton";
import { CartModal } from "./cart/CartModal";
export const Navbar = () => {
  const navigate = useNavigate();

  // cart
  const { isCartOpen, toggleCart, closeCart, items } = useCart();
  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  // auth
  const { user, isAuthenticated } = useAuth();

  // search
  const [searchParams] = useSearchParams();
  const search = searchParams.get("title") ?? "";

  const handleSearch = (query) => {
    // encodeURIComponent: codifica los caracteres especiales para la URL
    navigate(
      query ? `/catalog?title=${encodeURIComponent(query)}` : "/catalog",
    );
  };

  return (
    <nav className="navbar">
      <Link className="navbar__brand" to="/home">
        <img src={logo} alt="Relatos de Papel" className="navbar__logo" />
      </Link>

      <SearchBar key={search} defaultValue={search} onSearch={handleSearch} />

      <div className="navbar__actions">
        {isAuthenticated ? <ProfileButton user={user} /> : <LoginButton />}

        <div className="navbar__cart">
          <Button
            variant="icon"
            aria-label={`Carrito, ${cartItemCount} ${
              cartItemCount === 1 ? "artículo" : "artículos"
            }`}
            data-cart-toggle
            onClick={() => {
              toggleCart();
            }}
          >
            <i className="fa-solid fa-cart-shopping" aria-hidden="true"></i>
          </Button>
          {cartItemCount > 0 && (
            <span className="navbar__badge" aria-hidden="true">
              {cartItemCount}
            </span>
          )}
        </div>

        {/* cart modal */}
        <CartModal isOpen={isCartOpen} onClose={() => closeCart()} />
      </div>
    </nav>
  );
};
