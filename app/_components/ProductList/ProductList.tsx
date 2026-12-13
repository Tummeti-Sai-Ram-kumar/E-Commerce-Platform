import { FC, ReactElement } from "react";

import { getProducts } from "@/app/_data/data";
import { Product } from "../Product/Product";
import { Product as ProductType } from "@/app/products/page";

import styles from "./ProductList.module.css";

interface ProductListProps {
  filter: string;
}
export const ProductList: FC<ProductListProps> = async ({ filter }): Promise<ReactElement> => {
  const { data: products } = await getProducts();

  const filteredProducts = products.filter((product: ProductType) => {
    return filter === "All" || product.brand.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className={styles.productList}>
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product: ProductType) => {
          return <Product key={product.id} product={product} />;
        })
      ) : (
        <p className={styles.productList__empty}>No results found.. </p>
      )}
    </div>
  );
};
