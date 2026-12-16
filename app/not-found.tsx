/*
  Shown when the URL matches no page, or when a Server Component calls
  notFound() during render. That call is a special Next signal, not an Error,
  so app/error.tsx does not catch it and this UI renders inside the nearest
  matching segment instead.

  A thrown exception still goes to error.tsx. A slow await still goes to
  loading.tsx. This file is only the missing-page UI.
*/

import type { FC, ReactElement } from "react";
import Link from "next/link";

import styles from "./not-found.module.css";

const NotFound: FC = (): ReactElement => {
  return (
    <div className={styles.notFound}>
      <h1>404</h1>
      <p>Page not found</p>
      <Link href="/">Go back to the home page</Link>
    </div>
  );
};

export default NotFound;
