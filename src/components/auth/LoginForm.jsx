import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../Button";
import { FormField } from "./FormField";
import { AlertMessage } from "./AlertMessage";
import { useForm } from "../../hooks/useForm";
import { useAuth } from "../../hooks/useAuth";

export const LoginForm = () => {
  const { values, handleChange, reset } = useForm({ email: "", password: "" });
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(values.email, values.password)) {
      reset();
      navigate("/profile");
    } else {
      setError(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <FormField
        label="Email"
        id="email"
        name="email"
        type="email"
        placeholder="lucia@correo.com"
        autoComplete="email"
        required
        value={values.email}
        onChange={handleChange}
      />
      <FormField
        label="Contraseña"
        id="password"
        name="password"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        required
        value={values.password}
        onChange={handleChange}
      />

      <div className="login-form__actions">
        <Button type="submit">Iniciar sesión</Button>
      </div>

      {error && (
        <AlertMessage title="No hemos podido iniciar sesión">
          El email o la contraseña no son correctos.
        </AlertMessage>
      )}
    </form>
  );
};
