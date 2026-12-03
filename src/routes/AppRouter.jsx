import React from "react";
import { Routes, Route } from "react-router";
import { routes } from "./routes";

export const AppRouter = () => {
  return (
    <Routes>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Routes>
  );
};
