"use client";

import type { FC, ReactElement } from "react";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import { ButtonType, ProductType } from "@/app/types";

import { Stepper } from "../Stepper/Stepper";

import styles from "./Button.module.css";

interface ButtonProps {
  name: string;
  disabled?: boolean;
  className?: string;
  item?: ProductType;
}

interface InnerButtonProps extends Omit<ButtonProps, "item"> {
  onclick?: () => void;
}

const InnerButton: FC<InnerButtonProps> = ({ name, className, disabled = false, onclick }) => {
  return (
    <button type="button" className={`${styles.button} ${className ?? ""}`} disabled={disabled} onClick={onclick}>
      {name}
    </button>
  );
};

export const Button: FC<ButtonProps> = ({ name, className, disabled = false, item }): ReactElement => {
  const { setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const isInCart = cartItems.some((cartItem) => cartItem.id === item?.id);

  const handleAddToCart = (item?: ProductType) => {
    if (!item) return;

    setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
    setShowCart(true);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  if (name === ButtonType.CONTINUE_SHOPPING) {
    return <InnerButton name={name} className={className} disabled={disabled} onclick={handleContinueShopping} />;
  }

  if (name === ButtonType.ADD_TO_WISHLIST) {
    return <InnerButton name={name} className={className} disabled={disabled} />;
  }

  return isInCart ? (
    <Stepper item={item} className={className} />
  ) : (
    <InnerButton name={name} className={className} disabled={disabled} onclick={() => handleAddToCart(item)} />
  );
};
