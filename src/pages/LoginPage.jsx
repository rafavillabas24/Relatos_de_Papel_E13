import { Navigate } from "react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";

export const LoginPage = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1fr_380px] md:gap-12">
      <section>
        <h1 className="font-serif text-3xl font-black">
          Inicia sesión para continuar
        </h1>
        <p className="mt-3 mb-8 text-text-muted">
          Tu carrito se conserva mientras inicias sesión.
        </p>
        <LoginForm />
      </section>

      <aside className="h-fit rounded-xl border border-border bg-surface p-6">
        <h2 className="text-lg font-bold">¿Es tu primera compra?</h2>
        <p className="mt-3 text-sm text-text-muted">
          Para comprar necesitas una cuenta: así guardamos tu pedido, podrás
          seguir el envío y acceder a tus libros digitales.
        </p>
        <div className="mt-4 rounded-lg border border-dashed border-primary/40 bg-background p-4 text-sm">
          <p className="mb-1 font-semibold text-primary">
            <i className="fa-solid fa-user-check mr-2" aria-hidden="true"></i>
            Cuenta de prueba
          </p>
          <p>
            Email: <span className="font-mono">lucia@correo.com</span>
          </p>
          <p>
            Contraseña: <span className="font-mono">12345678</span>
          </p>
        </div>
      </aside>
    </div>
  );
};
