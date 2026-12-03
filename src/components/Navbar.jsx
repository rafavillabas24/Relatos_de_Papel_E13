import { routes } from "../routes/routes";
export const Navbar = () => {
  return (
    <div>
      {routes.map((route) => (
        <>
          <a key={route.path} href={route.path}>
            {route.path}
          </a>
          <br />
        </>
      ))}
      <hr />
    </div>
  );
};
