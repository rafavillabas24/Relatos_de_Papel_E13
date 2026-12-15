import { ProfilePage, LoginPage, LandingPage, BookDetailPage, CheckoutPage } from "../pages";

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
    path: "/checkout",
    element: <CheckoutPage />,
  }
];
