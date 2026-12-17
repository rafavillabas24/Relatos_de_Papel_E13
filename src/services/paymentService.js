// Simula el back-end del pago: stock, pasarela de pago y creación de pedidos.
// Todas las funciones son asíncronas (devuelven Promesas) como lo serían las
// llamadas reales con fetch(). Cuando exista un servidor, solo cambia este archivo.
import { books } from "../data/books";

const SOLD_UNITS_KEY = "relatos-de-papel-sold-units";
const ORDERS_KEY = "relatos-de-papel-orders";

// Datos de prueba para forzar un pago rechazado (como hacen Stripe o Redsys en modo test).
export const DECLINED_TEST_CARD = "4000000000000002";
export const DECLINED_TEST_PHONE = "600000000";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const readStorage = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

// Stock real = stock del catálogo - unidades ya vendidas en pedidos confirmados.
export const getAvailableStock = (bookId) => {
  const book = books.find((b) => b.id === bookId);
  if (!book) return 0;
  const soldUnits = readStorage(SOLD_UNITS_KEY, {});
  return Math.max(book.stock - (soldUnits[bookId] ?? 0), 0);
};

// Revalida el stock justo antes de cobrar.
// Devuelve la lista de libros que ya no tienen unidades suficientes (vacía = todo OK).
export const checkStock = async (items) => {
  await wait(700);
  return items.flatMap((item) => {
    const available = getAvailableStock(item.id);
    if (item.quantity <= available) return [];
    return [{ id: item.id, title: item.title, requested: item.quantity, available }];
  });
};

// Envía el cobro a la pasarela de pago.
// En la vida real esto viaja por HTTPS (conexión cifrada) y los datos de la tarjeta
// van directos a la pasarela: nuestra tienda nunca los guarda.
export const chargePayment = async ({ method, details, amount }) => {
  await wait(1500);

  const cardNumber = (details.cardNumber ?? "").replace(/\D/g, "");
  const phone = (details.phone ?? "").replace(/\D/g, "");

  const isDeclined =
    (method === "card" && cardNumber === DECLINED_TEST_CARD) ||
    (method === "bizum" && phone === DECLINED_TEST_PHONE);

  if (isDeclined || amount <= 0) {
    return {
      authorized: false,
      reason: "La entidad ha denegado la operación.",
    };
  }

  return { authorized: true, transactionId: `TX-${Date.now()}` };
};

// Crea el pedido y descuenta el stock. Solo se llama si el pago fue autorizado.
export const createOrder = async ({ userId, items, total, method, shipping, transactionId }) => {
  await wait(300);

  const soldUnits = readStorage(SOLD_UNITS_KEY, {});
  items.forEach((item) => {
    soldUnits[item.id] = (soldUnits[item.id] ?? 0) + item.quantity;
  });
  localStorage.setItem(SOLD_UNITS_KEY, JSON.stringify(soldUnits));

  const now = new Date();
  const order = {
    id: `RP-${now.getFullYear()}-${String(now.getTime()).slice(-4)}`,
    userId,
    date: now.toISOString().slice(0, 10),
    status: "Confirmado",
    items: items.map(({ id, quantity }) => ({ bookId: id, quantity })),
    total,
    paymentMethod: method,
    shipping,
    transactionId,
  };

  const savedOrders = readStorage(ORDERS_KEY, []);
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...savedOrders]));

  return order;
};
