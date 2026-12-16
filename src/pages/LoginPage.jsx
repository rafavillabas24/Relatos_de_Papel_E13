import { Navigate } from "react-router";
import { LoginForm } from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";

export const LoginPage = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <div className="login">
      <section>
        <h1 className="page-title page-title--heavy">
          Inicia sesión para continuar
        </h1>
        <br />
        {/* <p className="page-lead">
          Tu carrito se conserva mientras inicias sesión.
        </p> */}
        <LoginForm />
      </section>

      <aside className="login__aside">
        <h2 className="login__aside-title">¿Es tu primera compra?</h2>
        <p className="login__aside-text">
          Para comprar necesitas una cuenta: así guardamos tu pedido, podrás
          seguir el envío y acceder a tus libros digitales.
        </p>
        <div className="login__demo">
          <p className="login__demo-title">
            <i className="fa-solid fa-user-check login__demo-icon" aria-hidden="true"></i>
            Cuenta de prueba
          </p>
          <p>
            Email: <span className="login__demo-value">lucia@correo.com</span>
          </p>
          <p>
            Contraseña: <span className="login__demo-value">12345678</span>
          </p>
        </div>
      </aside>
    </div>
  );
};
