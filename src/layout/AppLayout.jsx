import { Outlet } from "react-router";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CartModal } from "../components/cart";

export function AppLayout() {
  return (
    <div className="app-shell">
      <Navbar title="Relatos de Papel" />
      <CartModal />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
