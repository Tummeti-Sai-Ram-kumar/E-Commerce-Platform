import type { FC, ReactElement } from "react";

import Image from "next/image";

import type { Product as productType } from "@/app/products/page";

import styles from "./Product.module.css";

export interface ProductProps {
  product: productType;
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
          <button className={styles.product__cart}>+ Add To Cart</button>
        </div>
      </div>
    </div>
  );
};
