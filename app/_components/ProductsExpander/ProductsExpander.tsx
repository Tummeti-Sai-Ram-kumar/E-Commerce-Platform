"use client";

import type { FC, ReactElement } from "react";
import { useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import type { ProductType } from "@/app/types";

import { Product } from "../Product/Product";

import styles from "./ProductsExpander.module.css";
import exploreAllBg from "./exploreAllBg.png";

interface ProductsExpanderProps {
  products: ProductType[];
}

export const ProductsExpander: FC<ProductsExpanderProps> = ({ products }): ReactElement => {
  const { setShowCart, cartItems, setCartItems } = useRootLayoutContext();

  const handleAddToCart = useCallback(
    (item?: ProductType) => {
      if (!item) return;

      setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
      setShowCart(true);
    },
    [setCartItems, setShowCart],
  );

  return (
    <div className={styles.productsExpander}>
      <div className={styles.productsExpander__header}>
        <p className={styles.productsExpander__title}>Trending Products</p>
      </div>
      <div className={styles.productsExpander__products}>
        {products.map((product: ProductType) => {
          const isInCart = cartItems.some((cartItem) => cartItem.id === product?.id);

          return <Product key={product.id} product={product} isInCart={isInCart} onClick={handleAddToCart} />;
        })}
        <div className={styles.productsExpander__exploreAllProducts}>
          <Image
            src={exploreAllBg}
            alt="Explore Full Catalog"
            fill
            className={styles.productsExpander__exploreAllProducts__image}
            placeholder="blur"
            loading="eager"
          />
          <p className={styles.productsExpander__exploreAllProducts__title}>Explore Full Catalog</p>
          <Link href="/products" className={styles.productsExpander__exploreAllProducts__button}>
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
};

ProductsExpander.displayName = "ProductsExpander";
