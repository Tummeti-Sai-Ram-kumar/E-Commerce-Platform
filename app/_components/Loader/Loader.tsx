import type { FC, ReactElement } from "react";
import Image from "next/image";

import styles from "./Loader.module.css";

export const Loader: FC = (): ReactElement => {
  return (
    <div className={styles.loader}>
      <div className={styles.loader__spinner}>
        <Image src="https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp" alt="Banner" fill />
      </div>
    </div>
  );
};
