import type { FC, ReactElement } from "react";
import { Suspense } from "react";

import { Footer } from "@/app/_components/Footer/Footer";
import { HeroBanner } from "@/app/_components/HeroBanner/HeroBanner";
import { Loader } from "@/app/_components/Loader/Loader";
import { NewArrivals } from "@/app/_components/NewArrivals/NewArrivals";
import { ProductsExpander } from "@/app/_components/ProductsExpander/ProductsExpander";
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
