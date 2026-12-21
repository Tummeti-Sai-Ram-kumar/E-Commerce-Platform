import type { FC, ReactElement } from "react";
import { Suspense } from "react";

import { Loader } from "@/app/_components/Loader/Loader";
import { ProductFilters } from "@/app/_components/ProductFilters/ProductFilters";
import { ProductList } from "@/app/_components/ProductList/ProductList";
import { getProducts } from "@/app/_data/data";

import styles from "@/app/_styles/Products.module.css";

interface ProductsProps {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

// export const dynamic = "force-dynamic"; /* This forces the page to be rendered dynamically so that every request will assume it to be a new one */
// export const revalidate = 0; /* This forces the page to be revalidated every time a request is made which makes it a dynamic page indeed */
// We can also make a server component to opt out of caching by using noStore() which indeed makes the route it is embedded to be dynamic

interface ProductListProps {
  filter: string;
}

const ProductListSection: FC<ProductListProps> = async ({ filter }): Promise<ReactElement> => {
  const { sneakers: products } = await getProducts();
  return <ProductList filter={filter} products={products} />;
};

const Products: FC<ProductsProps> = async ({ searchParams }): Promise<ReactElement> => {
  const { brand = "All" } = await searchParams;

  return (
    <div className={styles.products}>
      <ProductFilters />
      <Suspense key={brand} fallback={<Loader />}>
        <ProductListSection filter={brand} />
      </Suspense>
    </div>
  );
};

export default Products;
