import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./screens/Home/Home";

const OldHome = lazy(() =>
  import("./screens/OldHome/OldHome").then((module) => ({ default: module.OldHome }))
);

const router = createBrowserRouter([
  {
    path: "/old",
    element: (
      <Suspense fallback={<div className="min-h-screen bg-black" />}>
        <OldHome />
      </Suspense>
    ),
  },
  {
    path: "/*",
    element: <Home />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
