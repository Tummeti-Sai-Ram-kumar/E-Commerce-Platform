import { FC, PropsWithChildren, ReactElement } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
};

const CartLayout: FC<PropsWithChildren> = ({ children }): ReactElement => {
  return <div>Cart Layout {children}</div>;
};

export default CartLayout;
