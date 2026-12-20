import type { FC, ReactElement } from "react";
import type { Metadata } from "next";

import { getProduct, getProducts } from "@/app/_data/data";
import type { ProductType } from "@/app/types";

type ProductId = {
  productId: string;
};

interface ProductIdProps {
  params: Promise<ProductId>;
}

export const generateMetadata = async ({ params }: ProductIdProps): Promise<Metadata> => {
  const { productId } = await params;
  const product: ProductType = await getProduct(productId);
  return {
    title: `${product?.id}`,
  };
};

export const generateStaticParams = async () => {
  const { data: products } = await getProducts();
  const productIds = products.map((product: ProductType) => ({ productId: product.id }));

  return productIds;
};

const ProductId: FC<ProductIdProps> = async ({ params }): Promise<ReactElement> => {
  const { productId } = await params;
  const product: ProductType = await getProduct(productId);

  return (
    <div>
      <h1>ProductId page</h1>
    </div>
  );
};

export default ProductId;
