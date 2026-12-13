import type { FC, ReactElement } from "react";

import Link from "next/link";
import Image from "next/image";

import { TwitterIcon } from "./TwitterIcon";
import { InstagramIcon } from "./InstagramIcon";
import { FacebookIcon } from "./FacebookIcon";

import styles from "./Footer.module.css";

export const Footer: FC = (): ReactElement => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footer__left}>
        <p className={styles.footer__title}>REMO .</p>
        <p className={styles.footer__newsLetterTitle}>Subscribe to our Journal</p>
        <form className={styles.footer__newsLetterInputContainer}>
          <input className={styles.footer__newsLetterInput} type="email" placeholder="abcxyz@gmail.com" required />
          <button type="submit" className={styles.footer__newsLetterButton}>
            Subscribe
          </button>
        </form>
        <p className={styles.footer__followUsTitle}>Follow us</p>
        <div className={styles.footer__quickLinks}>
          <Link className={styles.footer__quickLink} href="https://x.com/">
            <TwitterIcon />
          </Link>
          <Link className={styles.footer__quickLink} href="https://www.instagram.com/">
            <InstagramIcon />
          </Link>
          <Link className={styles.footer__quickLink} href="https://www.facebook.com/">
            <FacebookIcon />
          </Link>
        </div>
        <small className={styles.footer__copyright}>© 2026 Impossible is Nothing. All rights reserved.</small>
      </div>
      <div className={styles.footer__banner}>
        <Image
          src="https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp"
          alt="Banner"
          fill
          className={styles.footer__bannerImage}
        />
      </div>
    </footer>
  );
};
