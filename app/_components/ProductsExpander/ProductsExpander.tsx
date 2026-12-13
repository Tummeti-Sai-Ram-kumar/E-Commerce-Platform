import { FC, ReactElement } from "react";

import Link from "next/link";

import { getProducts } from "@/app/_data/data";
import { Product } from "@/app/_components/Product/Product";
import type { Product as productType } from "@/app/products/page";

import styles from "./ProductsExpander.module.css";

export const ProductsExpander: FC = async (): Promise<ReactElement> => {
  const { data: products } = await getProducts();

  const primaryProducts = products.slice(-6, -1);

  return (
    <div className={styles.productsExpander}>
      <div className={styles.productsExpander__header}>
        <p className={styles.productsExpander__title}>Trending Products</p>
      </div>
      <div className={styles.productsExpander__products}>
        {primaryProducts.map((product: productType) => {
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
