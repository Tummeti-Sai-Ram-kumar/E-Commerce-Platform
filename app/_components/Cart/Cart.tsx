"use client";

import type { FC, ReactElement } from "react";
import { useCallback } from "react";
import Link from "next/link";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import { ButtonType } from "@/app/types";

import { Button } from "../Button/Button";
import { CartItem } from "./CartItem";
import { CloseIcon } from "./assets/CloseIcon";

import styles from "./Cart.module.css";

export const Cart: FC = (): ReactElement => {
  const { showCart, setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const removeFromCart = useCallback(
    (id: string) => {
      setCartItems((cartItems) => cartItems.filter((item) => item.id !== id));
    },
    [setCartItems],
  );

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const cartLength = cartItems.reduce((acc, cartItem) => acc + cartItem.quantity, 0);
  const subtotal = cartItems
    .reduce((acc, cartItem) => acc + (cartItem.price ?? cartItem.retail_price_cents / 100) * cartItem.quantity, 0)
    .toFixed(2);

  return (
    <div className={`${styles.cart} ${showCart ? styles["cart--reveal"] : ""}`}>
      <p className={styles.cart__title}>Your Cart ({cartLength})</p>
      <button className={styles.cart__close} onClick={() => setShowCart(false)}>
        <CloseIcon />
      </button>
      {cartItems.length > 0 ? (
        <div className={styles.cart__items}>
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} onRemove={removeFromCart} />
          ))}
        </div>
      ) : (
        <div className={styles.cart__empty}>
          <h3 className={styles.cart__emptyTitle}>Your cart is empty</h3>
          <p className={styles.cart__emptyDesc}>
            Looks like you haven&apos;t added any drops yet. Explore our latest arrivals and trending silhouettes.
          </p>

          <Button name={ButtonType.CONTINUE_SHOPPING} onclick={handleContinueShopping} />
        </div>
      )}

      {Number(subtotal) > 0 && (
        <div className={styles.cart__checkout}>
          <div className={styles.cart__checkoutSubtotal}>
            <p className={styles.cart__checkoutTitle}>SubTotal</p>
            <p className={styles.cart__checkoutPrice}>${subtotal}</p>
            <p className={styles.cart__checkoutTitle}>Shipping</p>
            <p className={styles.cart__checkoutPrice}>Free</p>
          </div>

          <div className={styles.cart__checkoutEstimatedTotal}>
            <p className={styles.cart__checkoutTitle}>Estimated Total</p>
            <p className={styles.cart__checkoutPrice}>${subtotal}</p>
          </div>
          <Button name={ButtonType.CHECKOUT} />
          <Link href="/" className={styles.cart__checkoutContinue} onClick={handleContinueShopping}>
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
};
