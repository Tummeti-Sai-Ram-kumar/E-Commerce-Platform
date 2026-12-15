"use client";

import type { FC, ReactElement } from "react";

import styles from "./Button.module.css";
import { ButtonType } from "@/app/types";

interface ButtonProps {
  name: string;
  disabled?: boolean;
  className?: string;
}

export const Button: FC<ButtonProps> = ({ name, className, disabled = false }): ReactElement => {
  const handleAddToCart = (item: ProductType) => {
    setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
  };

  if (name === ButtonType.ADD_TO_WISHLIST) {
    return (
      <button type="button" className={`${styles.button} ${className ?? ""}`} disabled={disabled}>
        {name}
      </button>
    );
  }

  return (
    <button type="button" className={`${styles.button} ${className ?? ""}`} disabled={disabled} onClick={() => handleAddToCart(item)}>
      {name}
    </button>
  );
};
