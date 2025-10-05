import { lazy } from "react";

const Email = lazy(() => import("./Email"));
const Password = lazy(() => import("./Password"));
const Name = lazy(() => import("./Name"));
const Verify = lazy(() => import("./verify"));

export { Email, Password, Name, Verify };
