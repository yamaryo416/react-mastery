import React from "react";

export const CustomInput = ({ value, onChange }) => {
  console.log("CustomInput Rendering");

  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      className="border border-sky-500"
    />
  );
};
