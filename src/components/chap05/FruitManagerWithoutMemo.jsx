import React, { useState } from "react";
import { AddFruitFormWithoutMemo } from "./AddFruitFormWithoutMemo";
import { FruitListWithoutMemo } from "./FruitListWithoutMemo";

export const FruitManagerWithoutMemo = () => {
  const [fruits, setFruits] = useState(["orange", "apple", "banana"]);
  const [name, setName] = useState("");
  const [keyword, setKeyword] = useState("");

  const addFruit = () => {
    setFruits((prevFruits) => [...prevFruits, name]);
  };

  const filteredFruits = fruits.filter((fruit) => fruit.includes(keyword));

  return (
    <div>
      <AddFruitFormWithoutMemo
        name={name}
        setName={setName}
        addFruit={addFruit}
      />
      <div>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <FruitListWithoutMemo fruits={filteredFruits} />
    </div>
  );
};
