"use client";

import type { FC, ReactElement } from "react";
import Image from "next/image";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import type { ProductType } from "@/app/types";
import { ButtonType } from "@/app/types";

import { Button } from "../Button/Button";
import { Stepper } from "../Stepper/Stepper";

import styles from "./Product.module.css";

export interface ProductProps {
  product: ProductType;
}

export const Product: FC<ProductProps> = ({ product }): ReactElement => {
  const { setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const isInCart = cartItems.some((cartItem) => cartItem.id === product?.id);

  const handleAddToCart = (item?: ProductType) => {
    if (!item) return;

    setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
    setShowCart(true);
  };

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
          {isInCart ? (
            <Stepper item={product} className={styles.product__cart} />
          ) : (
            <Button name={ButtonType.ADD_TO_CART} className={styles.product__cart} onclick={() => handleAddToCart(product)} />
          )}
        </div>
      </div>
    </div>
  );
};
