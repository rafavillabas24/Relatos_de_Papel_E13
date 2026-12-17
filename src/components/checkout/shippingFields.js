// Campos del formulario de dirección de envío y su validación.
// Mismo patrón que paymentMethods.js: el formulario se dibuja recorriendo esta lista.

export const SHIPPING_FIELDS = [
  {
    name: "fullName",
    label: "Nombre y apellidos",
    placeholder: "Lucía Fernández",
    autoComplete: "name",
    validate: (v) => (v.trim().length >= 3 ? "" : "Escribe el nombre de quien recibe el pedido."),
  },
  {
    name: "street",
    label: "Dirección",
    placeholder: "Calle Mayor 12, 3º B",
    autoComplete: "street-address",
    validate: (v) => (v.trim().length >= 5 ? "" : "Escribe la calle, el número y el piso."),
  },
  {
    name: "postalCode",
    label: "Código postal",
    placeholder: "28013",
    autoComplete: "postal-code",
    inputMode: "numeric",
    maxLength: 5,
    half: true,
    validate: (v) => (/^\d{5}$/.test(v.trim()) ? "" : "5 dígitos."),
  },
  {
    name: "city",
    label: "Ciudad",
    placeholder: "Madrid",
    autoComplete: "address-level2",
    half: true,
    validate: (v) => (v.trim().length >= 2 ? "" : "Escribe la ciudad."),
  },
  {
    name: "phone",
    label: "Teléfono de contacto",
    placeholder: "612 345 678",
    autoComplete: "tel",
    inputMode: "tel",
    validate: (v) =>
      /^[6789]\d{8}$/.test(v.replace(/\D/g, "").replace(/^34(?=\d{9}$)/, ""))
        ? ""
        : "Introduce un teléfono español de 9 dígitos.",
  },
];

// Devuelve { campo: "mensaje de error" } solo con los campos incorrectos.
export const validateShipping = (values) => {
  const errors = {};
  SHIPPING_FIELDS.forEach((field) => {
    const message = field.validate(values[field.name] ?? "");
    if (message) errors[field.name] = message;
  });
  return errors;
};

// Valores iniciales a partir del usuario logueado. Su dirección guardada tiene
// la forma "Calle Mayor 12, 3º B, 28013 Madrid": se separa en calle, CP y ciudad.
export const getInitialShipping = (user) => {
  const match = /^(.*),\s*(\d{5})\s+(.+)$/.exec(user?.address ?? "");
  return {
    fullName: user?.name ?? "",
    street: match ? match[1] : "",
    postalCode: match ? match[2] : "",
    city: match ? match[3] : "",
    phone: user?.phone ?? "",
  };
};
