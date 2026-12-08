import "./App.css";
import { useState } from "react";
import { AppRouter } from "./routes/AppRouter";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { CartModal } from "./components/cart/CartModal";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="bg-background text-text min-h-screen flex flex-col">
      <Navbar
        title="Relatos de Papel"
        setIsOpen={setIsCartOpen}
        isOpen={isCartOpen}
      />
      <CartModal isOpen={isCartOpen} setIsOpen={setIsCartOpen} />
      <main className="grow">
        <AppRouter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
