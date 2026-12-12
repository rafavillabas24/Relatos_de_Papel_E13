// Datos de prueba (mocks) para simular el back-end de usuarios y pedidos.
// Los pedidos referencian libros de books.js por su id.

export const users = [
  {
    id: 1,
    name: "Lucía Fernández",
    email: "lucia@correo.com",
    password: "12345678",
    phone: "+34 612 345 678",
    address: "Calle Mayor 12, 3º B, 28013 Madrid",
    memberSince: "2023-03-14",
  },
  {
    id: 2,
    name: "Carlos Ruiz",
    email: "carlos@correo.com",
    password: "12345678",
    phone: "+34 655 987 321",
    address: "Avenida de la Constitución 45, 41001 Sevilla",
    memberSince: "2024-09-02",
  },
];

export const orders = [
  {
    id: "RP-2026-0412",
    userId: 1,
    date: "2026-12-02",
    status: "En camino",
    items: [
      { bookId: 4, quantity: 1 },
      { bookId: 10, quantity: 2 },
    ],
  },
  {
    id: "RP-2026-0388",
    userId: 1,
    date: "2026-11-18",
    status: "Entregado",
    items: [{ bookId: 1, quantity: 1 }],
  },
  {
    id: "RP-2026-0351",
    userId: 1,
    date: "2026-10-27",
    status: "Entregado",
    items: [
      { bookId: 2, quantity: 1 },
      { bookId: 11, quantity: 1 },
      { bookId: 9, quantity: 1 },
    ],
  },
  {
    id: "RP-2026-0297",
    userId: 1,
    date: "2026-09-05",
    status: "Entregado",
    items: [{ bookId: 5, quantity: 1 }],
  },
  {
    id: "RP-2026-0240",
    userId: 1,
    date: "2026-07-21",
    status: "Cancelado",
    items: [
      { bookId: 6, quantity: 1 },
      { bookId: 3, quantity: 1 },
    ],
  },
  {
    id: "RP-2026-0175",
    userId: 1,
    date: "2026-05-30",
    status: "Entregado",
    items: [{ bookId: 7, quantity: 1 }],
  },
  {
    id: "RP-2026-0102",
    userId: 1,
    date: "2026-03-11",
    status: "Entregado",
    items: [{ bookId: 12, quantity: 1 }],
  },
  {
    id: "RP-2026-0399",
    userId: 2,
    date: "2026-11-22",
    status: "Entregado",
    items: [
      { bookId: 9, quantity: 1 },
      { bookId: 8, quantity: 1 },
    ],
  },
  {
    id: "RP-2026-0266",
    userId: 2,
    date: "2026-08-14",
    status: "Entregado",
    items: [{ bookId: 10, quantity: 1 }],
  },
];
