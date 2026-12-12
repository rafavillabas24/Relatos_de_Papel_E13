import { Button } from "./Button";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router";
import logo from "../assets/logo.jpg";

export const Navbar = ({ setIsOpen, isOpen }) => {
  return (
    <nav className="flex items-center justify-between bg-background px-6 py-3">
      <Link className="shrink-0" to="/">
        <img src={logo} alt="Relatos de Papel" className="h-12 w-auto mix-blend-multiply" />
      </Link>

      <SearchBar onSearch={(query) => console.log(query)} />
      <div className="flex items-center gap-4">
        <Link to="/">Landing</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="icon" aria-label="Perfil">
          <i className="fa-solid fa-user text-md"></i>
        </Button>

        <Button
          variant="icon"
          aria-label="Carrito"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="fa-solid fa-cart-shopping text-md"></i>
        </Button>
      </div>
    </nav>
  );
};
