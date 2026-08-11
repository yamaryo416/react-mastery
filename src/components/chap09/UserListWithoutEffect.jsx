import React from "react";
import { useLoaderData } from "react-router";

export const UserListWithoutEffect = () => {
  const fetchState = useLoaderData();

  if (fetchState.status === "error") return <p>エラー: {fetchState.message}</p>;

  return (
    <ul className="grid w-full gap-1 text-sm grid-cols-4">
      {fetchState.data.users.map((user) => (
        <li key={user.id} className="truncate py-0.5">
          {user.firstName}
        </li>
      ))}
    </ul>
  );
};
