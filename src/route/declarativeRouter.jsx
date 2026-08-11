import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "../components/chap09/Home";
import { About } from "../components/chap09/About";
import { Layout } from "../components/chap09/Layout";
import { UserLayout } from "../components/chap09/UserLayout";
import { UserListWithEffect } from "../components/chap09/UserListWithEffect";
import { UserDetailWithEffect } from "../components/chap09/UserDetailWithEffect";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/users" element={<UserLayout />}>
            <Route index element={<UserListWithEffect />} />
            <Route path=":id" element={<UserDetailWithEffect />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
