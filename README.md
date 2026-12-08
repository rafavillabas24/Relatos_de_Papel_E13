# Relatos de Papel

Aplicación web de una librería, hecha con React y Vite para la asignatura de Desarrollo FullStack

## Puesta en marcha

```bash
git clone https://github.com/rafavillabas24/Relatos_de_Papel_E13.git
cd Relatos_de_Papel_E13
npm i
npm run dev
```

Abre la URL que aparece en la terminal (normalmente http://localhost:5173).

## Tecnologías

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com/home)
- [Font Awesome](https://docs.fontawesome.com/) (iconos; [buscador](https://fontawesome.com/search?ic=free))

Ya vienen en `package.json`, así que `npm i` las instala todas.

## Estructura del proyecto

```
├── public/              # Archivos estáticos (favicon, iconos)
├── scripts/
│   └── generateBooks.js # Genera src/data/books.js
└── src/
    ├── assets/          # Imágenes y otros recursos
    ├── components/      # Button, Navbar, Footer, SearchBar
    │   ├── books/       # BookCard
    │   └── cart/        # CartModal, CartItem
    ├── context/         # AuthContext (autenticación)
    ├── data/            # books.js y mockData.js
    ├── hooks/           # useForm
    ├── pages/           # Landing, Home, Login, Profile, BookDetail, Checkout
    ├── routes/          # AppRouter.jsx y routes.jsx
    ├── App.css
    ├── App.jsx          # Layout principal
    └── main.jsx         # Punto de entrada
```

## Datos de los libros

`src/data/books.js` se genera con un script que se ejecuta a mano, desde la raíz del proyecto:

```bash
node scripts/generateBooks.js
```

## Estilos

Los colores se definen en `@theme`, dentro del CSS principal. Usa las clases de la paleta (`bg-primary`, `text-text`, `bg-surface`...) y evita colores directos como `bg-blue-600`.
