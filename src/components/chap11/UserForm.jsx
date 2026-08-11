import { useMutation, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import { createUser } from "../../api/userApi";
import { userQueryKeys } from "../../queries/userQueryKeys";

export const UserForm = () => {
  const [user, setUser] = useState({ firstName: "", lastName: "", age: 0 });
  const queryClient = useQueryClient();

  const onChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      // queryClient.invalidateQueries({
      //   queryKey: userQueryKeys.all,
      // });
      queryClient.setQueriesData(userQueryKeys.all, (old) => ({
        users: [...old.users, user],
      }));
    },
  });

  return (
    <div>
      <input
        className="border"
        name="firstName"
        value={user.firstName}
        type="text"
        // onChange={(e) => setUser({ ...user, name: e.target.value })}
        onChange={onChange}
      />
      <input
        className="border"
        name="lastName"
        value={user.lastName}
        type="text"
        // onChange={(e) => setUser({ ...user, name: e.target.value })}
        onChange={onChange}
      />
      <input
        className="border"
        name="age"
        value={user.age}
        type="number"
        // onChange={(e) => setUser({ ...user, age: e.target.value })}
        onChange={onChange}
      />

      <div>
        <button onClick={() => mutation.mutate(user)}>追加</button>
      </div>
    </div>
  );
};
