import { Button } from "../Button";
import { FormField } from "../auth/FormField";
import { PAYMENT_METHODS, getPaymentMethod } from "./paymentMethods";

// Selector de método de pago + campos del método elegido.
// No guarda estado propio: los valores y errores le llegan del componente padre
// (PaymentStep) y le avisa de los cambios con onChange / onMethodChange / onSubmit.
export const PaymentMethodForm = ({
  methodId,
  onMethodChange,
  values,
  errors,
  onChange,
  onSubmit,
  isProcessing,
  processingText,
}) => {
  const method = getPaymentMethod(methodId);

  return (
    <form onSubmit={onSubmit} noValidate className="payment-form">
      <fieldset disabled={isProcessing}>
        <legend className="payment-form__legend">Método de pago</legend>
        <div className="payment-form__methods">
          {PAYMENT_METHODS.map((option) => (
            <label
              key={option.id}
              className={`payment-method ${
                option.id === methodId ? "payment-method--selected" : ""
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.id}
                checked={option.id === methodId}
                onChange={() => onMethodChange(option.id)}
                className="payment-method__radio"
              />
              <i className={`${option.icon} payment-method__icon`} aria-hidden="true"></i>
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={isProcessing} className="form-grid">
        <legend className="payment-form__hidden-legend">Datos de {method.label}</legend>
        {method.fields.map((field) => (
          <div key={field.name} className={`form-grid__field ${field.half ? "form-grid__field--half" : ""}`}>
            <FormField
              label={field.label}
              id={field.name}
              name={field.name}
              type={field.type ?? "text"}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              inputMode={field.inputMode}
              maxLength={field.maxLength}
              value={values[field.name]}
              onChange={onChange}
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
      </fieldset>

      <p className="payment-form__secure">
        <i className="fa-solid fa-lock" aria-hidden="true"></i>
        Pago seguro con conexión cifrada. No guardamos los datos de tu tarjeta.
      </p>

      <Button type="submit" disabled={isProcessing}>
        {isProcessing ? (
          <>
            <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
            <span className="btn__label">{processingText}</span>
          </>
        ) : (
          <span className="btn__label">Pagar</span>
        )}
      </Button>
    </form>
  );
};
