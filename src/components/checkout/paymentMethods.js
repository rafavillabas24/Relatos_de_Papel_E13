// Configuración de los métodos de pago: qué campos pide cada uno y cómo se validan.
// El formulario se dibuja a partir de esta lista, así que añadir un método nuevo
// es tan sencillo como añadir un objeto aquí.

const onlyDigits = (value) => value.replace(/\D/g, "");

// Algoritmo de Luhn: detecta números de tarjeta mal tecleados.
const passesLuhn = (digits) => {
  let sum = 0;
  digits
    .split("")
    .reverse()
    .forEach((char, index) => {
      let digit = Number(char);
      if (index % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    });
  return sum % 10 === 0;
};

// MM/AA válido y no caducado.
const isValidExpiry = (value) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1);
};

export const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Tarjeta",
    icon: "fa-regular fa-credit-card",
    fields: [
      {
        name: "cardName",
        label: "Titular de la tarjeta",
        placeholder: "Como aparece en la tarjeta",
        autoComplete: "cc-name",
        validate: (v) => (v.trim().length >= 3 ? "" : "Escribe el nombre del titular."),
      },
      {
        name: "cardNumber",
        label: "Número de tarjeta",
        placeholder: "4242 4242 4242 4242",
        autoComplete: "cc-number",
        inputMode: "numeric",
        maxLength: 19,
        validate: (v) => {
          const digits = onlyDigits(v);
          if (digits.length !== 16) return "El número debe tener 16 dígitos.";
          return passesLuhn(digits) ? "" : "El número de tarjeta no es válido.";
        },
      },
      {
        name: "expiry",
        label: "Caducidad",
        placeholder: "MM/AA",
        autoComplete: "cc-exp",
        maxLength: 5,
        half: true,
        validate: (v) => (isValidExpiry(v) ? "" : "Fecha no válida o caducada."),
      },
      {
        name: "cvv",
        label: "CVV",
        placeholder: "123",
        autoComplete: "cc-csc",
        inputMode: "numeric",
        type: "password",
        maxLength: 3,
        half: true,
        validate: (v) => (/^\d{3}$/.test(v) ? "" : "3 dígitos del reverso."),
      },
    ],
  },
  {
    id: "bizum",
    label: "Bizum",
    icon: "fa-solid fa-mobile-screen",
    fields: [
      {
        name: "phone",
        label: "Teléfono asociado a Bizum",
        placeholder: "612 345 678",
        autoComplete: "tel-national",
        inputMode: "tel",
        validate: (v) =>
          /^[67]\d{8}$/.test(onlyDigits(v)) ? "" : "Introduce un móvil español de 9 dígitos.",
      },
    ],
  },
  {
    id: "paypal",
    label: "PayPal",
    icon: "fa-brands fa-paypal",
    fields: [
      {
        name: "paypalEmail",
        label: "Email de tu cuenta PayPal",
        placeholder: "tu@correo.com",
        autoComplete: "email",
        type: "email",
        validate: (v) => (/^\S+@\S+\.\S+$/.test(v.trim()) ? "" : "Introduce un email válido."),
      },
    ],
  },
];

export const getPaymentMethod = (methodId) =>
  PAYMENT_METHODS.find((method) => method.id === methodId);

// Valida solo los campos del método elegido. Devuelve { campo: "mensaje de error" }.
export const validatePayment = (methodId, values) => {
  const errors = {};
  getPaymentMethod(methodId).fields.forEach((field) => {
    const message = field.validate(values[field.name] ?? "");
    if (message) errors[field.name] = message;
  });
  return errors;
};

// Texto seguro para mostrar el método usado (nunca el número completo).
export const describePayment = (methodId, values) => {
  if (methodId === "card") return `Tarjeta acabada en ${onlyDigits(values.cardNumber).slice(-4)}`;
  if (methodId === "bizum") return "Bizum";
  return "PayPal";
};
