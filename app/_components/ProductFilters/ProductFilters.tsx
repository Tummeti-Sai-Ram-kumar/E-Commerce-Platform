"use client";

import type { FC, ReactElement, MouseEvent } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import styles from "./ProductFilters.module.css";

const brands = ["All", "Air Jordan", "Adidas", "Nike"];

export const ProductFilters: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentBrand = searchParams.get("brand") ?? "All";

  const handleFilterClick = (event: MouseEvent<HTMLDivElement>) => {
    const element = event.target as HTMLDivElement;
    const brand = element.dataset.brand ?? "All";

    // push it to the router or url
    // router.push(`/products?brand=${brand}`);

    const params = new URLSearchParams(searchParams);
    params.set("brand", brand);

    router.replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className={styles.productFilters} onClick={handleFilterClick}>
      {brands.map((brand) => {
        return (
          <div
            key={brand}
            className={`${styles.productFilters__filter} ${currentBrand === brand ? styles["productFilters__filter--active"] : ""}`}
            data-brand={brand}
          >
            {brand}
          </div>
        );
      })}
    </div>
  );
};
