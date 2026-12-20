import { notFound } from "next/navigation";

import type { ProductType } from "@/app/types";

const API_ARRIVALS_URL = process.env.VITE_ARRIVALS_URL;
const API_PRODUCT_URL = process.env.VITE_PRODUCT_URL;
const API_PRODUCT_KEY = process.env.VITE_PRODUCT_KEY;

export const getArrivals = async () => {
	const controller = new AbortController();

	try {
		if (!API_ARRIVALS_URL) {
			throw new Error("API_ARRIVALS_URL is not defined here");
		}

		const response = await fetch(API_ARRIVALS_URL, { signal: controller.signal });
		return await response.json();
	} catch (error) {
		notFound(); // This will trigger the not-found.tsx file
		return error;
	}
}

export const getProducts = async () => {
	try {
		if (!API_PRODUCT_URL || !API_PRODUCT_KEY) {
			throw new Error("API_PRODUCT_URL or API_PRODUCT_KEY is not defined here");
		}

		const response = await fetch(API_PRODUCT_URL, {
			headers: {
				Authorization: API_PRODUCT_KEY,
			},
			// next: {
			// 	revalidate: 3600, /* This will revalidate the page every hour which is the ISR */
			// },
			// cache: "no-store", /* This will opt out of caching, so every uncached req will make the page to be dynamic */
		});

		return await response.json();

	} catch (err) {
		notFound(); // This will trigger the not-found.tsx file
		return err;
	}
};

export const getProduct = async (productId: string) => {
	try {
		const { data: products } = await getProducts();
		const product = products.find((product: ProductType) => product.id === productId);
		return product;

	} catch (err) {
		notFound();
		return err;
	}
}