import type { FC, ReactElement } from "react";
import Image from "next/image";

import { Button } from "@/app/_components/Button/Button";

import type { ProductType } from "@/app/types";
import { ButtonType } from "@/app/types";

import styles from "./Product.module.css";

export interface ProductProps {
  product: ProductType;
}

export const Product: FC<ProductProps> = ({ product }): ReactElement => {
  return (
    <div className={styles.product}>
      <div className={styles.product__image}>
        <Image src={product.image} alt={product.title} fill />
      </div>
      <div className={styles.product__content}>
        <p className={styles.product__title}>{product.title}</p>
        <p>{product.brand}</p>

        <div className={styles.product__actions}>
          <p className={styles.product__price}>USD {product.avg_price}</p>
          <Button name={ButtonType.ADD_TO_CART} className={styles.product__cart} item={product} />
        </div>
      </div>
    </div>
  );
};
