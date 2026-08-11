import React, { useEffect, useState } from "react";

export const FruitList = ({ fruits }) => {
  const [keyword, setKeyword] = useState("");
  const filteredFruits = fruits.filter((fruit) => fruit.name.includes(keyword));
  //   const [filteredFruits, setFilteredFruits] = useState([]);

  //   useEffect(() => {
  //     const result = fruits.filter((fruit) => fruit.name.includes(keyword));
  //     setFilteredFruits(result);
  //   }, [keyword, fruits]);

  return (
    <div>
      <div>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
      </div>
      <ul>
        {filteredFruits.map((fruit) => (
          <li key={fruit.id}>{fruit.name}</li>
        ))}
      </ul>
    </div>
  );
};
