import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./screens/Home/Home";
import { OldHome } from "./screens/OldHome/OldHome";

const router = createBrowserRouter([
  {
    path: "/old",
    element: <OldHome />,
  },
  {
    path: "/*",
    element: <Home />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
