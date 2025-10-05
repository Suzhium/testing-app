import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import { ErrorElement } from "./components/common/error-element";
import { NotFound } from "./components/common/not-found";
import { buildGlobRoutes } from "./lib/route-builder";

const globTree = import.meta.glob([
  "./pages/(main)/index.tsx",
  "./pages/**/*.tsx",
  "!./pages/**/components/**/*.tsx",
  "!./pages/**/_components/**/*.tsx",
]);

const tree = buildGlobRoutes(globTree);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: tree,
    ErrorBoundary: ErrorElement,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
