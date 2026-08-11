import React from "react";

export const Card = ({ children }) => {
  return (
    <div className="border border-red-50 rounded-sm bg-red-500 shadow-sm p-4">
      {children}
    </div>
  );
};
