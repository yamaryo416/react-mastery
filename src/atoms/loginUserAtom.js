import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export const loginUserAtom = atomWithStorage("react-mastery:login-user", null);

export const loginUserDisplayNameAtom = atom((get) => {
  const user = get(loginUserAtom);
  return user?.name ?? "未ログイン";
});
