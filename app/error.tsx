"use client";

/*
  Catches a throw during render of this segment's page, its loading.tsx,
  its not-found.tsx, and nested layouts such as app/cart/layout.tsx.
  It does not wrap app/layout.tsx. A throw in the root layout skips this
  file and is handled by app/global-error.tsx.

  The boundary stays mounted in the browser, so a later re-render is still
  caught. A click handler, a setTimeout, or a fetch that rejects after render
  is not caught, because those run outside rendering. notFound() is not a normal
  throw either, so this file does not show for a missing route.
*/

import type { FC, ReactElement } from "react";

const ErrorMsg: FC<{ errorMsg: string; reset: () => void }> = ({ errorMsg, reset }): ReactElement => {
  return (
    <div>
      <p>Error: {errorMsg}</p>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default ErrorMsg;
