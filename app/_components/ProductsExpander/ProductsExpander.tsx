import type { FC, ReactElement } from "react";
import Link from "next/link";

import type { ProductType } from "@/app/types";

import { Product } from "../Product/Product";

import styles from "./ProductsExpander.module.css";

interface ProductsExpanderProps {
  products: ProductType[];
}

export const ProductsExpander: FC<ProductsExpanderProps> = ({ products }): ReactElement => {
  const primaryProducts = products.slice(-6, -1);

  return (
    <div className={styles.productsExpander}>
      <div className={styles.productsExpander__header}>
        <p className={styles.productsExpander__title}>Trending Products</p>
      </div>
      <div className={styles.productsExpander__products}>
        {primaryProducts.map((product: ProductType) => {
          return <Product key={product.id} product={product} />;
        })}
        <div className={styles.productsExpander__exploreAllProducts}>
          <p className={styles.productsExpander__exploreAllProducts__title}>Explore Full Catalog</p>
          <Link href="/products" className={styles.productsExpander__exploreAllProducts__button}>
            View All Products
          </Link>
        </div>
      </div>
    </div>
  );
};
