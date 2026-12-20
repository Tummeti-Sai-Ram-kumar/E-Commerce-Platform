"use client";

import type { FC, ReactElement } from "react";
import Image from "next/image";
import Link from "next/link";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import { ButtonType } from "@/app/types";

import { Button } from "../Button/Button";
import { Stepper } from "../Stepper/Stepper";
import { CloseIcon } from "./assets/CloseIcon";
import { DeleteIcon } from "./assets/DeleteIcon";

import styles from "./Cart.module.css";

export const Cart: FC = (): ReactElement => {
  const { showCart, setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const removeFromCart = (id: string) => {
    setCartItems((cartItems) => cartItems.filter((item) => item.id !== id));
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const cartLength = cartItems.reduce((acc, cartItem) => acc + cartItem.quantity, 0);
  const subtotal = cartItems.reduce((acc, cartItem) => acc + (cartItem.avg_price ?? cartItem.price) * cartItem.quantity, 0).toFixed(2);

  return (
    <div className={`${styles.cart} ${showCart ? styles["cart--reveal"] : ""}`}>
      <p className={styles.cart__title}>Your Cart ({cartLength})</p>
      <button className={styles.cart__close} onClick={() => setShowCart(false)}>
        <CloseIcon />
      </button>
      {cartItems.length > 0 ? (
        <div className={styles.cart__items}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.cart__item}>
              <Image src={item.image ?? item.thumbnail} width={100} height={100} alt={item.id} className={styles.cart__itemImage} />
              <p className={styles.cart__itemBrand}>{item.title.slice(0, 36)}</p>
              <p className={styles.cart__itemSize}>Size: 9</p>
              <p className={styles.cart__itemPrice}>USD {item.avg_price ?? item.price}</p>
              <button className={styles.cart__itemDelete} onClick={() => removeFromCart(item.id)}>
                <DeleteIcon />
              </button>
              <Stepper item={item} className={styles.cart__itemStepper} />
            </div>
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
