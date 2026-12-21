export type ProductType = {
    id: string;
    image: string;
    grid_picture_url: string;
    brand_name: string;
    name: string;
    retail_price_cents: number;
    price: number;
    title: string;
    thumbnail: string;
    brand: string;
    quantity: number;
};

export enum ButtonType {
    ADD_TO_CART = "+ Add To Cart",
    ADD_TO_WISHLIST = "Add to Wishlist",
    CONTINUE_SHOPPING = "Continue Shopping",
    CHECKOUT = "Checkout",
}