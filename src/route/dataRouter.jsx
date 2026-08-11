import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router";
import { Home } from "../components/chap09/Home";
import { About } from "../components/chap09/About";
import { Layout } from "../components/chap09/Layout";
import { UserLayout } from "../components/chap09/UserLayout";
import { UserListWithEffect } from "../components/chap09/UserListWithEffect";
import { UserDetailWithEffect } from "../components/chap09/UserDetailWithEffect";
import { UserListWithoutEffect } from "../components/chap09/UserListWithoutEffect";
import { UserDetailWithoutEffect } from "../components/chap09/UserDetailWithoutEffect";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      {
        path: "/users",
        element: <UserLayout />,
        children: [
          {
            index: true,
            element: <UserListWithoutEffect />,
            loader: async () => {
              return fetch("https://dummyjson.com/users")
                .then((res) => {
                  if (!res.ok) throw new Error("取得に失敗しました");
                  return res.json();
                })
                .then((data) => ({ status: "ok", data }))
                .catch((err) => ({ status: "error", message: err.message }));
            },
          },
          {
            path: ":id",
            element: <UserDetailWithoutEffect />,
            loader: async ({ params }) => {
              const userPromise = fetch(
                `https://dummyjson.com/users/${params.id}`
              ).then((res) => {
                if (!res.ok) throw new Error("取得に失敗しました");
                return res.json();
              });
              return { userPromise };
            },
          },
        ],
      },
    ],
  },
]);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
