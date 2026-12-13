/*
  Shown when the URL matches no page, or when a Server Component calls
  notFound() during render. That call is a special Next signal, not an Error,
  so app/error.tsx does not catch it and this UI renders inside the nearest
  matching segment instead.

  A thrown exception still goes to error.tsx. A slow await still goes to
  loading.tsx. This file is only the missing-page UI.
*/

import type { FC, ReactElement } from "react";

const NotFound: FC = (): ReactElement => {
  return <div>notFound</div>;
};

export default NotFound;
