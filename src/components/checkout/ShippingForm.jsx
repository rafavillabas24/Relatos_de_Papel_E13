import { useState } from "react";
import { Button } from "../Button";
import { FormField } from "../auth";
import { useForm } from "../../hooks";
import { SHIPPING_FIELDS, validateShipping } from "./shippingFields";

// Paso 1 del checkout: datos de la dirección de envío.
// Cuando los datos son válidos, se los entrega al padre con onNext(values).
export const ShippingForm = ({ initialValues, onNext }) => {
  const { values, handleChange } = useForm(initialValues);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const formErrors = validateShipping(values);
    setErrors(formErrors);
    if (Object.keys(formErrors).length === 0) {
      onNext(values);
    }
  };

  return (
    <section className="checkout-step">
      <h2 className="checkout-step__title">Dirección de envío</h2>
      <p className="checkout-step__lead">¿Dónde quieres recibir tus libros?</p>

      <form onSubmit={handleSubmit} noValidate className="form-grid">
        {SHIPPING_FIELDS.map((field) => (
          <div key={field.name} className={`form-grid__field ${field.half ? "form-grid__field--half" : ""}`}>
            <FormField
              label={field.label}
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              inputMode={field.inputMode}
              maxLength={field.maxLength}
              value={values[field.name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
            />
            {errors[field.name] && (
              <p id={`${field.name}-error`} className="form-field__error">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        <div className="form-grid__actions">
          <Button type="submit">
            Continuar a la revisión
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Button>
        </div>
      </form>
    </section>
  );
};
