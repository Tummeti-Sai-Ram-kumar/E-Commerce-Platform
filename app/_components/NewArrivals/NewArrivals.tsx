"use client";

import type { FC, ReactElement, MouseEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProductType } from "@/app/types";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";

import { MemoizedChevronIcon } from "./assets/ChevronIcon";
import { MemoizedNewArrival } from "./NewArrival";

import styles from "./NewArrivals.module.css";

interface NewArrivalsProps {
  products: (ProductType & { price: number })[];
}

export const NewArrivals: FC<NewArrivalsProps> = ({ products }): ReactElement => {
  const { setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const [currentIndex, setCurrentIndex] = useState(0);

  const slideRef = useRef<HTMLDivElement>(null);

  const handlePrevious = useCallback(() => {
    setCurrentIndex((currentIndex - 1 + products.length) % products.length);
  }, [currentIndex, products]);

  const handleNext = useCallback(() => {
    setCurrentIndex((currentIndex + 1) % products.length);
  }, [currentIndex, products]);

  const handleDotClick = (element: MouseEvent<HTMLDivElement>) => {
    if (!(element.target instanceof Element)) return;

    const target = element.target as HTMLDivElement;

    const index = target.closest<HTMLButtonElement>("[data-index]")?.dataset.index ?? currentIndex;

    setCurrentIndex(Number(index));
  };

  const handleAddToCart = useCallback(
    (item?: ProductType) => {
      if (!item) return;

      setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
      setShowCart(true);
    },
    [setCartItems, setShowCart],
  );

  useEffect(() => {
    const element = slideRef.current;

    if (!element) return;

    element.style.setProperty("--current-index", currentIndex.toString());

    return (): void => {
      element.style.removeProperty("--current-index");
    };
  }, [currentIndex]);

  return (
    <div className={styles.newArrivals}>
      <div className={styles.newArrivals__header}>
        <p className={styles.newArrivals__title}>New Arrivals</p>
        <div className={styles.newArrivals__controls}>
          <MemoizedChevronIcon className={styles.newArrivals__prev} onClick={handlePrevious} />
          <MemoizedChevronIcon className={styles.newArrivals__next} onClick={handleNext} />
        </div>
      </div>

      <div className={styles.newArrivals__slidesWrapper}>
        <div className={styles.newArrivals__items} ref={slideRef}>
          {products.map((item) => {
            const isInCart = cartItems.some((cartItem) => cartItem.id === item?.id);

            return <MemoizedNewArrival key={item.id} item={item} isInCart={!!isInCart} onClick={handleAddToCart} />;
          })}
        </div>
      </div>

      <div className={styles.newArrivals__dots} onClick={handleDotClick}>
        {Array.from({ length: products.length }, (_, index) => {
          return (
            <button
              type="button"
              data-index={index}
              className={`${styles.newArrivals__dot} ${index === currentIndex || index === currentIndex + 1 ? styles.newArrivals__dotActive : ""}`}
              key={index}
            />
          );
        })}
      </div>
    </div>
  );
};
