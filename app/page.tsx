import type { FC, ReactElement } from "react";
import { Suspense } from "react";

import { Footer } from "@/app/_components/Footer/Footer";
import { HeroBanner } from "@/app/_components/HeroBanner/HeroBanner";
import { Loader } from "@/app/_components/Loader/Loader";
import { NewArrivals } from "@/app/_components/NewArrivals/NewArrivals";
import { ProductsExpander } from "@/app/_components/ProductsExpander/ProductsExpander";
import { getArrivals, getProducts } from "@/app/_data/data";

const NewArrivalsSection: FC = async (): Promise<ReactElement> => {
  const { products } = await getArrivals();

  return <NewArrivals products={products} />;
};

const ProductsExpanderSection: FC = async (): Promise<ReactElement> => {
  const { sneakers: data } = await getProducts();
  return <ProductsExpander products={data?.slice(-6, -1) ?? []} />;
};

const Page: FC = (): ReactElement => {
  return (
    <>
      <HeroBanner />
      <Suspense fallback={<Loader />}>
        <NewArrivalsSection />
        <ProductsExpanderSection />
      </Suspense>
      <Footer />
    </>
  );
};

export default Page;
