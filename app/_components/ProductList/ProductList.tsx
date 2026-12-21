"use client";

import type { FC, ReactElement } from "react";
import { useCallback } from "react";

import { useRootLayoutContext } from "@/app/_context/RootLayoutProvider";
import type { ProductType } from "@/app/types";

import { Product } from "../Product/Product";

import styles from "./ProductList.module.css";

interface ProductListProps {
  filter: string;
  products: ProductType[];
}

export const ProductList: FC<ProductListProps> = ({ filter, products }): ReactElement => {
  const { cartItems, setCartItems, setShowCart } = useRootLayoutContext();

  const handleAddToCart = useCallback(
    (item?: ProductType) => {
      if (!item) return;
      setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
      setShowCart(true);
    },
    [setCartItems, setShowCart],
  );

  const filteredProducts = products.filter((product: ProductType) => {
    return filter === "All" || product.brand_name.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className={styles.productList}>
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product: ProductType) => {
          const isInCart = cartItems.some((cartItem: ProductType) => cartItem.id === product.id);
          return <Product key={product.id} product={product} onClick={handleAddToCart} isInCart={isInCart} />;
        })
      ) : (
        <p className={styles.productList__empty}>No results found.. </p>
      )}
    </div>
  );
};
