import { useQuery } from "@tanstack/react-query";
import React from "react";
import { fetchUsers } from "../../api/userApi";
import { userQueryKeys } from "../../queries/userQueryKeys";

export const UserListWithEffect = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: userQueryKeys.all,
    queryFn: fetchUsers,
    staleTime: 1000 * 60,
  });

  if (isLoading) return <p>読み込み中...</p>;

  if (error) return <p>エラー</p>;

  return (
    <ul className="grid w-full gap-1 text-sm grid-cols-4">
      {data.users.map((user) => (
        <li key={user.id} className="truncate py-0.5">
          {user.firstName}
        </li>
      ))}
    </ul>
  );
};
