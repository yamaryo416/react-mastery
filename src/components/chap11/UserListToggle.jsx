import React, { useState } from "react";
import { UserListWithEffect } from "./UserListWithEffect";

export const UserListToggle = () => {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>切り替え</button>
      {show && <UserListWithEffect />}
    </div>
  );
};
