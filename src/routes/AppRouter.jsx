import { Routes, Route } from "react-router";
import { routes } from "./routes";
import { AppLayout } from "../layout/AppLayout";

const layoutRoutes = routes.filter((route) => route.layout !== false);
const noLayoutRoutes = routes.filter((route) => route.layout === false);
export const AppRouter = () => {
  return (
    <Routes>
      {noLayoutRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}

      <Route element={<AppLayout />}>
        {layoutRoutes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
      </Route>
    </Routes>
  );
};
