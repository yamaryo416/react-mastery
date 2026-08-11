import { atom } from "jotai";

export const notificationsAtom = atom([]);

export const appendNotificationAtom = atom(null, (get, set, text) => {
  set(notificationsAtom, (prev) => [...prev, { id: Date.now(), text }]);
});

export const notificationsHubAtom = atom(
  (get) => get(notificationsAtom).length,
  (get, set, text) => {
    set(notificationsAtom, (prev) => [...prev, { id: Date.now(), text }]);
  }
);
