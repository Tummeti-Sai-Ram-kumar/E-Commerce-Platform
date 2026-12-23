"use client";

import type { FC, ReactElement } from "react";
import { memo } from "react";

import placeHolder from "@/app/_assets/placeHolder.jpg";
import type { ProductType } from "@/app/types";
import { ButtonType } from "@/app/types";

import { ImageWithLoader } from "../ImageWithLoader/ImageWithLoader";
import { Button } from "../Button/Button";
import { Stepper } from "../Stepper/Stepper";

import styles from "./Product.module.css";

export interface ProductProps {
  product: ProductType;
  isInCart: boolean;
  onClick: (item?: ProductType) => void;
}

const ProductInner: FC<ProductProps> = ({ product, isInCart, onClick }): ReactElement => {
  return (
    <div className={styles.product}>
      <div className={styles.product__image}>
        <ImageWithLoader
          src={product.grid_picture_url}
          alt={product.title ?? product.name}
          fill
          placeholder="blur"
          blurDataURL={placeHolder.blurDataURL}
        />
      </div>
      <div className={styles.product__content}>
        <p className={styles.product__title}>{product.title ?? product.name}</p>
        <p className={styles.product__brand}>{product.brand ?? product.brand_name}</p>

        <div className={styles.product__actions}>
          <p className={styles.product__price}>USD {product.retail_price_cents / 100} </p>
          {isInCart ? (
            <Stepper item={product} className={styles.product__cart} />
          ) : (
            <Button name={ButtonType.ADD_TO_CART} className={styles.product__cart} onclick={() => onClick(product)} />
          )}
        </div>
      </div>
    </div>
  );
};

export const Product = memo(ProductInner);
Product.displayName = "Product";
