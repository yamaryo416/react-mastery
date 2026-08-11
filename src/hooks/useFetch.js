import { useEffect, useState } from "react";

export const useFetch = (url) => {
  const [fetchState, setFetchState] = useState({ status: "loading" });

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("取得に失敗しました");
        return res.json();
      })
      .then((data) => setFetchState({ status: "ok", data }))
      .catch((err) => setFetchState({ status: "error", message: err.message }));
  }, [url]);

  return fetchState;
};
