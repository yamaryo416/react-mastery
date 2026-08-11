import React from "react";
import { useAtom } from "jotai";
import {
  notificationsAtom,
  notificationsHubAtom,
} from "../../atoms/notificationsAtom";

export const NotificationBell = () => {
  const [notifications] = useAtom(notificationsAtom);
  const [notificationsLength] = useAtom(notificationsHubAtom);

  console.log("NotificationBell Rendering");
  return (
    <div>
      <span>通知: {notificationsLength}件</span>
      <ul>
        {notifications.map((notification) => (
          <li key={notification.id}>{notification.text}</li>
        ))}
      </ul>
    </div>
  );
};
