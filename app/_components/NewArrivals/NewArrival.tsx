"use client";

import type { FC, ReactElement } from "react";
import { memo } from "react";

import placeHolder from "@/app/_assets/placeHolder.jpg";
import type { ProductType } from "@/app/types";
import { ButtonType } from "@/app/types";

import { ImageWithLoader } from "../ImageWithLoader/ImageWithLoader";
import { Button } from "../Button/Button";
import { Stepper } from "../Stepper/Stepper";

import styles from "./NewArrivals.module.css";

export interface NewArrivalProps {
  item: ProductType;
  isInCart: boolean;
  onClick: (item?: ProductType) => void;
}

const NewArrival: FC<NewArrivalProps> = ({ item, isInCart, onClick }): ReactElement => {
  return (
    <div className={styles.newArrivals__slide}>
      <div className={styles.newArrivals__slideImageContainer}>
        <ImageWithLoader
          src={item.thumbnail}
          alt={item.title}
          className={styles.newArrivals__slideImage}
          fill
          placeholder="blur"
          blurDataURL={placeHolder.blurDataURL}
        />
      </div>

      <div className={styles.newArrivals__slideContent}>
        <p>New drop</p>
        <p className={styles.newArrivals__captionTitle}>{item.title}</p>
        <p>{item.brand}</p>
        <p className={styles.newArrivals__captionPrice}>USD {item.price}</p>
        <div className={styles.newArrivals__buttons}>
          {isInCart ? (
            <Stepper item={item} className={styles.newArrivals__itemStepper} />
          ) : (
            <Button name={ButtonType.ADD_TO_CART} onclick={() => onClick(item)} />
          )}
          <Button name={ButtonType.ADD_TO_WISHLIST} disabled />
        </div>
      </div>
    </div>
  );
};

export const MemoizedNewArrival = memo(NewArrival);
MemoizedNewArrival.displayName = "NewArrival";
