import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import "./index.css";
import App from "./App.jsx";
import UsersDetail from "./Components/UsersDetail.jsx";
import UpdateUsers from "./Components/UpdateUsers.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/users/:id",
    Component: UsersDetail,
    loader: ({ params }) => fetch(`http://localhost:3000/users/${params.id}`),
  },
  {
    path: "update/:id",
    Component: UpdateUsers,
     loader: ({ params }) => fetch(`http://localhost:3000/users/${params.id}`),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);
