import React, { useEffect, useState } from "react";

export const Timer = () => {
  const [time, setTime] = useState(0);

  console.log("Timer Rendering1");

  useEffect(() => {
    setInterval(() => setTime((prevTime) => prevTime + 1), 1000);
    console.log("Timer useEffect");
  }, []);

  console.log("Timer Rendering2");

  return <div>{time}</div>;
};
