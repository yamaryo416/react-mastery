import React, { useState } from "react";

export const UserForm = () => {
  const [user, setUser] = useState({ name: "", age: 0, email: "" });

  const onChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  return (
    <div>
      <input
        name="name"
        value={user.name}
        type="text"
        // onChange={(e) => setUser({ ...user, name: e.target.value })}
        onChange={onChange}
      />
      <input
        name="age"
        value={user.age}
        type="number"
        // onChange={(e) => setUser({ ...user, age: e.target.value })}
        onChange={onChange}
      />
      <input
        name="email"
        value={user.email}
        type="email"
        // onChange={(e) => setUser({ ...user, age: e.target.value })}
        onChange={onChange}
      />
      <p>
        {user.name} / {user.age}歳 / email: {user.email}
      </p>
    </div>
  );
};
