"use client";

import type { FC, ReactElement } from "react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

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

  const [startIndex, setStartIndex] = useState(0);

  const productListRef = useRef<HTMLDivElement>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((product: ProductType) => {
      return filter === "All" || product.brand_name.toLowerCase() === filter.toLowerCase();
    });
  }, [products, filter]);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(0, Math.min(startIndex + 10, filteredProducts.length));
  }, [filteredProducts, startIndex]);

  const handleAddToCart = useCallback(
    (item?: ProductType) => {
      if (!item) return;
      setCartItems((cartItems) => [{ ...item, quantity: 1 }, ...cartItems]);
      setShowCart(true);
    },
    [setCartItems, setShowCart],
  );

  useEffect(() => {
    if (!productListRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && filteredProducts.length > 0) {
        setStartIndex((prev) => prev + 10);
      }
    });

    observer.observe(productListRef.current);

    return (): void => observer.disconnect();
  }, [filteredProducts]);

  return (
    <div className={styles.productList}>
      {paginatedProducts && paginatedProducts.length > 0 ? (
        paginatedProducts.map((product: ProductType) => {
          const isInCart = cartItems.some((cartItem: ProductType) => cartItem.id === product.id);
          return <Product key={product.id} product={product} onClick={handleAddToCart} isInCart={isInCart} />;
        })
      ) : (
        <p className={styles.productList__empty}>No results found.. </p>
      )}
      <div className={styles.productList__dummyRef} ref={productListRef} />
    </div>
  );
};
