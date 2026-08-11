import React from "react";
import { useSearchParams } from "react-router";

export const About = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword");

  return (
    <div>
      <h2>このアプリについて</h2>
      <p>keyword: {keyword}</p>
      <button onClick={() => setSearchParams({ keyword: "huga" })}>更新</button>
    </div>
  );
};
