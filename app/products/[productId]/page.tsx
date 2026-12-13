import { FC, ReactElement } from "react";
import { Metadata } from "next";

import { getProduct, getProducts } from "@/app/_data/data";
import { Product } from "@/app/products/page";

type ProductId = {
  productId: string;
};

interface ProductIdProps {
  params: Promise<ProductId>;
}

export const generateMetadata = async ({ params }: ProductIdProps): Promise<Metadata> => {
  const { productId } = await params;
  const product: Product = await getProduct(productId);
  return {
    title: `${product?.id}`,
  };
};

export const generateStaticParams = async () => {
  const { data: products } = await getProducts();
  const productIds = products.map((product: Product) => ({ productId: product.id }));

  return productIds;
};

const ProductId: FC<ProductIdProps> = async ({ params }): Promise<ReactElement> => {
  const { productId } = await params;
  const product: Product = await getProduct(productId);

  return (
    <div>
      <h1>ProductId page</h1>
    </div>
  );
};

export default ProductId;
