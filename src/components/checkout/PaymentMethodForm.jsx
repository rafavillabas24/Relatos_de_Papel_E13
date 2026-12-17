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
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <fieldset disabled={isProcessing}>
        <legend className="mb-3 text-sm font-medium">Método de pago</legend>
        <div className="grid grid-cols-3 gap-3">
          {PAYMENT_METHODS.map((option) => (
            <label
              key={option.id}
              className={`flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-3 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary ${
                option.id === methodId
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={option.id}
                checked={option.id === methodId}
                onChange={() => onMethodChange(option.id)}
                className="sr-only"
              />
              <i className={`${option.icon} text-xl`} aria-hidden="true"></i>
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={isProcessing} className="grid grid-cols-2 gap-4">
        <legend className="sr-only">Datos de {method.label}</legend>
        {method.fields.map((field) => (
          <div key={field.name} className={field.half ? "col-span-1" : "col-span-2"}>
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
              <p id={`${field.name}-error`} className="mt-1 text-sm text-accent">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </fieldset>

      <p className="flex items-center gap-2 text-xs text-text-muted">
        <i className="fa-solid fa-lock" aria-hidden="true"></i>
        Pago seguro con conexión cifrada. No guardamos los datos de tu tarjeta.
      </p>

      <Button type="submit" disabled={isProcessing}>
        {isProcessing ? (
          <>
            <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
            <span className="font-medium">{processingText}</span>
          </>
        ) : (
          <span className="font-medium">Pagar</span>
        )}
      </Button>
    </form>
  );
};
