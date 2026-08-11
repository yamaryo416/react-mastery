import React from "react";
import { useFetch } from "../../hooks/useFetch";

export const ProductList = () => {
  const fetchState = useFetch("https://dummyjson.com/products");

  if (fetchState.status === "loading") return <p>読み込み中...</p>;

  if (fetchState.status === "error") return <p>エラー: {fetchState.message}</p>;

  return (
    <ul>
      {fetchState.data.products.map((product) => (
        <li key={product.id}>{product.title}</li>
      ))}
    </ul>
  );
};
