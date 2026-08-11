import React from "react";
import { useAtom } from "jotai";
import { loginUserDisplayNameAtom } from "../../atoms/loginUserAtom";

export const SettingsPage = () => {
  const [displayName] = useAtom(loginUserDisplayNameAtom);

  console.log("SettingPage Rendering");

  return (
    <div>
      <h2>設定</h2>
      <p>{displayName}</p>
    </div>
  );
};
