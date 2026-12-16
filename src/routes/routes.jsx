import {
  ProfilePage,
  LoginPage,
  LandingPage,
  BookDetailPage,
  CatalogPage,
  CheckoutPage,
} from "../pages";

export const routes = [
  {
    path: "/",
    element: <LandingPage />,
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
    path: "/catalog",
    element: <CatalogPage />,
  },
  {
    path: "/checkout",
    element: <CheckoutPage />,
  },
];
