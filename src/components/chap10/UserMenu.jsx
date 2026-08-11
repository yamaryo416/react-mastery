import React from "react";
import { useAtom } from "jotai";
import {
  loginUserAtom,
  loginUserDisplayNameAtom,
} from "../../atoms/loginUserAtom";

export const UserMenu = () => {
  const [, setLoginUser] = useAtom(loginUserAtom);
  const [displayName] = useAtom(loginUserDisplayNameAtom);

  console.log("UserMenu Rendering");

  return (
    <div>
      <span>{displayName}</span>
      <button onClick={() => setLoginUser({ id: 1, name: "taro" })}>
        ログイン
      </button>
      <button onClick={() => setLoginUser(null)}>ログアウト</button>
    </div>
  );
};
