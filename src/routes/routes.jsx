import {
  ProfilePage,
  LoginPage,
  HomePage,
  // LandingPage,
  BookDetailPage,
  CatalogPage,
  CheckoutPage,
} from "../pages";

export const routes = [
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
  {
    path: "/books/:id",
    element: <BookDetailPage />,
  },
  {
    path: "/catalogo",
    element: <CatalogPage />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
  },
];
