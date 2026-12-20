"use client";

import type { FC, ReactElement } from "react";
import { memo } from "react";
import Image from "next/image";

import type { ProductType } from "@/app/types";

import { Stepper } from "../Stepper/Stepper";
import { DeleteIcon } from "./assets/DeleteIcon";

import styles from "./Cart.module.css";

export interface CartItemProps {
  item: ProductType;
  onRemove: (id: string) => void;
}

const CartItemInner: FC<CartItemProps> = ({ item, onRemove }): ReactElement => {
  return (
    <div className={styles.cart__item}>
      <Image src={item.image ?? item.thumbnail} width={100} height={100} alt={item.id} className={styles.cart__itemImage} />
      <p className={styles.cart__itemBrand}>{item.title.slice(0, 36)}</p>
      <p className={styles.cart__itemSize}>Size: 9</p>
      <p className={styles.cart__itemPrice}>USD {item.avg_price ?? item.price}</p>
      <button type="button" className={styles.cart__itemDelete} onClick={() => onRemove(item.id)}>
        <DeleteIcon />
      </button>
      <Stepper item={item} className={styles.cart__itemStepper} />
    </div>
  );
};

export const CartItem = memo(CartItemInner);
