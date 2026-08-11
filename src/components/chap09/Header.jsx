import React from "react";
import { Link, NavLink } from "react-router";

export const Header = () => {
  return (
    <nav className="flex gap-5 p-4 bg-sky-400">
      {/* <Link to="/">ホーム</Link>
      <Link to="/about">About</Link> */}
      <NavLink
        to="/"
        className={({ isActive }) => (isActive ? "font-bold" : "")}
      >
        ホーム
      </NavLink>
      <NavLink
        to="/about?keyword=hoge"
        className={({ isActive }) => (isActive ? "font-bold" : "")}
      >
        About
      </NavLink>
    </nav>
  );
};
