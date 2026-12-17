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
    <section className="max-w-2xl">
      <h2 className="mb-1 font-serif text-2xl font-black">Dirección de envío</h2>
      <p className="mb-6 text-text-muted">¿Dónde quieres recibir tus libros?</p>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-2 gap-4">
        {SHIPPING_FIELDS.map((field) => (
          <div key={field.name} className={field.half ? "col-span-1" : "col-span-2"}>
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
              <p id={`${field.name}-error`} className="mt-1 text-sm text-accent">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        <div className="col-span-2 flex justify-end pt-2">
          <Button type="submit">
            Continuar a la revisión
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </Button>
        </div>
      </form>
    </section>
  );
};
