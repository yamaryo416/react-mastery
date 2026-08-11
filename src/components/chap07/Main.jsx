import React from "react";
import { SettingsPage } from "./SettingsPage";
import { NotificationButton } from "./NotificationButton";

export const Main = () => {
  console.log("Main Rendering");

  return (
    <main>
      <SettingsPage />
      <NotificationButton />
    </main>
  );
};
