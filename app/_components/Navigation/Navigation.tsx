"use client";

import { FC, ReactElement } from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import styles from "./Navigation.module.css";

export const Navigation: FC = (): ReactElement => {
  const pathName = usePathname();

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.nav__brand}>
        REMO .
      </Link>

      <ul className={styles.nav__links}>
        <li>
          <Link href="/" className={`${styles.nav__link} ${pathName === "/" ? styles.nav__linkActive : ""}`}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className={`${styles.nav__link} ${pathName === "/about" ? styles.nav__linkActive : ""}`}>
            About
          </Link>
        </li>
        <li>
          <Link href="/products" className={`${styles.nav__link} ${pathName === "/products" ? styles.nav__linkActive : ""}`}>
            Products
          </Link>
        </li>
        <li>
          <Link href="/cart" className={`${styles.nav__link} ${pathName === "/cart" ? styles.nav__linkActive : ""}`}>
            Cart
          </Link>
        </li>
      </ul>
    </nav>
  );
};
