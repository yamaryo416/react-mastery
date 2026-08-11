import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

export const UserDetailWithEffect = () => {
  const { id } = useParams();
  const [fetchState, setFetchState] = useState({ status: "loading" });

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("取得に失敗しました");
        return res.json();
      })
      .then((data) => setFetchState({ status: "ok", data }))
      .catch((err) => setFetchState({ status: "error", message: err.message }));
  }, [id]);

  if (fetchState.status === "loading") return <p>読み込み中...</p>;

  if (fetchState.status === "error") return <p>エラー: {fetchState.message}</p>;

  const { firstName, lastName } = fetchState.data;

  return (
    <h3 className="text-lg font-bold">
      {firstName} {lastName}
    </h3>
  );
};
