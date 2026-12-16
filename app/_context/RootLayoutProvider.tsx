"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type FC,
  type PropsWithChildren,
  type ReactElement,
  type SetStateAction,
} from "react";

import type { ProductType } from "@/app/types";

interface RootLayoutState {
  showCart: boolean;
  setShowCart: Dispatch<SetStateAction<boolean>>;
  cartItems: ProductType[];
  setCartItems: Dispatch<SetStateAction<ProductType[]>>;
}

const initialState: RootLayoutState = {
  showCart: false,
  cartItems: [],
  setShowCart: () => {},
  setCartItems: () => {},
};

const RootLayoutContext = createContext(initialState);

export const RootLayoutProvider: FC<PropsWithChildren> = ({ children }): ReactElement => {
  const [showCart, setShowCart] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<ProductType[]>([]);

  const value = useMemo(() => {
    return {
      showCart,
      setShowCart,
      cartItems,
      setCartItems,
    };
  }, [showCart, cartItems]);

  return <RootLayoutContext.Provider value={value}>{children}</RootLayoutContext.Provider>;
};

export const useRootLayoutContext = (): RootLayoutState => {
  return useContext(RootLayoutContext);
};
