import React, { useRef } from "react";

export const TextInputWithFocusButton = () => {
  const inputEl = useRef(null);

  const onButtonClick = () => {
    if (inputEl.current === null) return;
    inputEl.current.focus();
  };

  return (
    <div>
      <input ref={inputEl} type="text" />
      <button onClick={onButtonClick}>入力欄にフォーカスを当てる</button>
    </div>
  );
};
