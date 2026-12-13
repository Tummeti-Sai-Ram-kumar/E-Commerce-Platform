import { FC, ReactElement } from "react";

import styles from "./Loader.module.css";

export const Loader: FC = (): ReactElement => {
  return <div className={styles.loader}>Loading...</div>;
};
