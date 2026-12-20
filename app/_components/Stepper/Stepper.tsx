"use client";

import type { FC, ReactElement } from "react";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import type { ProductType } from "@/app/types";

import styles from "./Stepper.module.css";

interface StepperProps {
  item?: ProductType;
  className?: string;
}

export const Stepper: FC<StepperProps> = ({ item, className }): ReactElement => {
  const { cartItems, setCartItems } = useRootLayoutContext();

  const itemQuanity = cartItems.find((cartItem) => cartItem.id === item?.id)?.quantity ?? 0;

  const handleDecrement = (item?: ProductType) => {
    const editedCartItems = cartItems.map((cartItem) => {
      return cartItem.id === item?.id ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem;
    });

    const filteredCartItems = editedCartItems.filter((cartItem) => cartItem.quantity > 0);

    setCartItems(filteredCartItems);
  };

  const handleIncrement = (item?: ProductType) => {
    const editedCartItems = cartItems.map((cartItem) =>
      cartItem.id === item?.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
    );

    setCartItems(editedCartItems);
  };

  return (
    <div className={`${styles.stepper} ${className ?? ""}`}>
      <button className={styles.stepper__decrement} onClick={() => handleDecrement(item)} disabled={itemQuanity === 0}>
        -
      </button>
      <span className={styles.stepper__input}>{itemQuanity}</span>
      <button className={styles.stepper__increment} onClick={() => handleIncrement(item)}>
        +
      </button>
    </div>
  );
};
