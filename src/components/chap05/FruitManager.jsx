import React, { useCallback, useMemo, useState } from "react";
import { FruitList } from "./FruitList";
import { AddFruitForm } from "./AddFruitForm";

export const FruitManager = () => {
  const [fruits, setFruits] = useState(["orange", "apple", "banana"]);
  const [name, setName] = useState("");
  const [keyword, setKeyword] = useState("");

  const addFruit = useCallback(() => {
    setFruits((prevFruits) => [...prevFruits, name]);
  }, [name]);

  const filteredFruits = useMemo(() => {
    return fruits.filter((fruit) => fruit.includes(keyword));
  }, [fruits, keyword]);

  return (
    <div>
      <AddFruitForm name={name} setName={setName} addFruit={addFruit} />
      <div>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <FruitList fruits={filteredFruits} />
    </div>
  );
};
