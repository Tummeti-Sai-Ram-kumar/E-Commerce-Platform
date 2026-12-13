"use client";

/*
  Catches a throw in the root layout or root template, the two files
  app/error.tsx cannot wrap. When fetched data fails, it replaces the root layout,
  so it must render its own <html> and <body>. The nav, font, and root
  metadata from app/layout.tsx are not around it.

  It does not catch a missing URL (that is not-found.tsx) or a slow await
  (that is loading.tsx). It also misses click handlers and other code that
  runs after render, same as app/error.tsx.
*/

import type { FC, ReactElement } from "react";

const GlobalError: FC<{ error: Error }> = ({ error }): ReactElement => {
  return (
    <html lang="en">
      <body>
        <div>error: {error.message}</div>
      </body>
    </html>
  );
};

export default GlobalError;
