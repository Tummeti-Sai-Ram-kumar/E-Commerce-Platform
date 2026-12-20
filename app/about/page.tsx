import type { FC, ReactElement } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import styles from "@/app/_styles/About.module.css";

export const metadata: Metadata = {
  title: "About",
};

export const About: FC = (): ReactElement => {
  return (
    <section className={styles.about}>
      <p className={styles.about__eyebrow}>Impossible is Nothing</p>
      <h1 className={styles.about__title}>Built for people who keep going</h1>

      <p className={styles.about__text}>
        We started with a simple belief: gear should not slow you down. Whether you are chasing a personal best, rebuilding after a setback,
        or just showing up when motivation is quiet — the right pair under your feet changes how the day feels.
      </p>

      <p className={styles.about__text}>
        This shop is a small, honest selection of sneakers we actually care about. No noise. No endless catalog theater. Just pieces with
        clear prices, a cart that stays out of your way, and a product view that gets to the point.
      </p>

      <h2 className={styles.about__subtitle}>What grit looks like here</h2>
      <ul className={styles.about__list}>
        <li>Show up even when the run is ugly.</li>
        <li>Choose tools that last longer than the hype cycle.</li>
        <li>Improve in small steps — one session, one pair, one habit at a time.</li>
      </ul>

      <p className={styles.about__text}>
        Impossible is not a finish line. It is the voice that says “not yet.” We build for that voice — for the early mornings, the quiet
        reps, and the people who refuse to treat effort as optional.
      </p>

      <p className={styles.about__text}>
        Browse the floor, open a product, add what earns a place in your rotation. When you are ready, the cart is one click away.
      </p>

      <p className={styles.about__cta}>
        <Link href="/" className={styles.about__link}>
          Back to the shop
        </Link>
        <Link href="/cart" className={styles.about__linkSecondary}>
          Open cart
        </Link>
      </p>
    </section>
  );
};

export default About;
