import type { FC, ReactElement } from "react";
import { Suspense } from "react";

import { HeroBanner } from "@/app/_components/HeroBanner/HeroBanner";
import { NewArrivals } from "@/app/_components/NewArrivals/NewArrivals";
import { Footer } from "@/app/_components/Footer/Footer";
import { ProductsExpander } from "./_components/ProductsExpander/ProductsExpander";
import { Loader } from "@/app/_components/Loader/Loader";
import { getArrivals } from "@/app/_data/data";

const NewArrivalsSection: FC = async (): Promise<ReactElement> => {
  const { products } = await getArrivals();

  return <NewArrivals products={products} />;
};

const Page: FC = (): ReactElement => {
  return (
    <>
      <HeroBanner />
      <Suspense fallback={<Loader />}>
        <NewArrivalsSection />
        <ProductsExpander />
      </Suspense>
      <Footer />
    </>
  );
};

export default Page;
