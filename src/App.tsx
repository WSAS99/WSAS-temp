import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./screens/Home/Home";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <Home />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
