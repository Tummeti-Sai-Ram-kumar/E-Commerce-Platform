export type ProductType = {
    avg_price: number;
    id: string;
    image: string;
    min_price: number;
    max_price: number;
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