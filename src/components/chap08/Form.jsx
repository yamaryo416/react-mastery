import React from "react";
import { Button } from "./Button";

import styles from "./Form.module.css";

export const Form = () => {
  return (
    <form>
      <Button>送信</Button>
      <button className={styles.primary}>閉じる</button>
    </form>
  );
};
