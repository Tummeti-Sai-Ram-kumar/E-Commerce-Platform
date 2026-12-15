"use client";

import type { FC, ReactElement, MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import type { ProductType } from "@/app/types";

import { Stepper } from "@/app/_components/Stepper/Stepper";
import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import { ButtonType } from "@/app/types";

import { ChevronIcon } from "./assets/ChevronIcon";
import { Button } from "../Button/Button";

import styles from "./NewArrivals.module.css";

interface NewArrivalsProps {
  products: (ProductType & { price: number })[];
}

export const NewArrivals: FC<NewArrivalsProps> = ({ products }): ReactElement => {
  const { cartItems, setCartItems } = useRootLayoutContext();

  const [currentIndex, setCurrentIndex] = useState(0);

  const slideRef = useRef<HTMLDivElement>(null);

  const handlePrevious = () => {
    setCurrentIndex((currentIndex - 1 + products.length) % products.length);
  };

  const handleNext = () => {
    setCurrentIndex((currentIndex + 1) % products.length);
  };

  const handleDotClick = (element: MouseEvent<HTMLDivElement>) => {
    if (!(element.target instanceof Element)) return;

    const target = element.target as HTMLDivElement;

    const index = target.closest<HTMLButtonElement>("[data-index]")?.dataset.index ?? currentIndex;

    setCurrentIndex(Number(index));
  };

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
          <ChevronIcon className={styles.newArrivals__prev} onClick={handlePrevious} />
          <ChevronIcon className={styles.newArrivals__next} onClick={handleNext} />
        </div>
      </div>

      <div className={styles.newArrivals__slidesWrapper}>
        <div className={styles.newArrivals__items} ref={slideRef}>
          {products.map((item, index) => {
            const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);

            return (
              <div key={item.id} className={styles.newArrivals__slide}>
                <div className={styles.newArrivals__slideImageContainer}>
                  <Image src={item.thumbnail} alt={item.title} className={styles.newArrivals__slideImage} fill />
                </div>

                <div className={styles.newArrivals__slideContent}>
                  <p>New drop</p>
                  <p className={styles.newArrivals__captionTitle}>{products[index]?.title}</p>
                  <p>{products[index]?.brand}</p>
                  <p className={styles.newArrivals__captionPrice}>USD {products[index]?.price}</p>
                  <div className={styles.newArrivals__buttons}>
                    <Button name={ButtonType.ADD_TO_CART} />
                    <Button name={ButtonType.ADD_TO_WISHLIST} disabled />
                  </div>
                </div>
              </div>
            );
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
