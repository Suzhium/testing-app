import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";

export function Component() {
  return (
    <>
      <Helmet>
        <title>Zora Health</title>
      </Helmet>
      <Outlet />
    </>
  );
}
