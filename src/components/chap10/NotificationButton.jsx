import React from "react";
import { useAtom } from "jotai";
import { notificationsHubAtom } from "../../atoms/notificationsAtom";

export const NotificationButton = () => {
  const [, appendNotification] = useAtom(notificationsHubAtom);

  console.log("NotificationButton Rendering");
  return (
    <div>
      <button onClick={() => appendNotification("hoge")}>hogeを追加</button>
      <button onClick={() => appendNotification("huga")}>hugaを追加</button>
    </div>
  );
};
