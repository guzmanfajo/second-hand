import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../hooks/useCart";
import { useCurrency } from "../context/CurrencyContext";
import Container from "../components/ui/Container";
import CartItem from "../components/ui/CartItem";

function Cart() {
    const { cart, total } = useCart();
    const { formatPrice } = useCurrency();

    return (
        <main className="bg-(--surface)">
            <Container className="py-12 lg:py-16">
                <div className="mb-8 lg:mb-10">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold text-(--text-primary)">
                            Shopping Cart
                        </h1>

                        <p className="mt-2 text-(--text-secondary)">
                            {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
                        </p>

                        <div className="mt-5 h-px w-24 bg-(--text-primary)"></div>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-10">
                    <section className="flex flex-col gap-6">
                        {cart.length > 0 ? (
                            cart.map(item => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                />
                            ))
                        ) : (
                            
                            <div className="rounded-2xl border border-(--border) bg-(--surface) py-20 text-center">
                                <ShoppingBag
                                    size={54}
                                    strokeWidth={1.2}
                                    className="mx-auto mb-6 text-(--text-secondary)"
                                />

                                <h2 className="text-2xl font-semibold text-(--text-primary)">
                                    Your cart is empty
                                </h2>

                                <p className="mt-3 text-(--text-secondary)">
                                    Add some products to start shopping.
                                </p>

                                <Link
                                    to="/#shop"
                                    className="mt-8 inline-flex rounded-lg bg-(--text-primary) px-6 py-3 text-(--background) transition-opacity hover:opacity-90"
                                >
                                    Continue Shopping
                                </Link>
                            </div>
                        )}
                    </section>

                    <aside 
                        className="
                            h-fit
                            rounded-2xl
                            border
                            border-(--border)
                            bg-(--surface)
                            p-6
                            shadow-md
                            transition-shadow
                            duration-300
                            hover:shadow-lg
                            lg:sticky
                            lg:top-28
                        "
                    >

                        <h2 className="text-2xl font-semibold text-(--text-primary)">
                            Order Summary
                        </h2>

                        <div className="mt-8 space-y-4">
                            <div className="flex justify-between">
                                <span className="text-(--text-secondary)">
                                    Subtotal
                                </span>

                                <span className="font-medium text-(--text-primary)">
                                    {formatPrice(total)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-(--text-secondary)">
                                    Shipping
                                </span>

                                <span className="font-medium text-(--text-primary)">
                                    Free
                                </span>
                            </div>
                        </div>

                        <div className="my-6 border-t border-(--border)" />

                        <div className="flex justify-between text-xl font-semibold">
                            <span className="text-(--text-primary)">
                                Total
                            </span>

                            <span className="text-(--text-primary)">
                                {formatPrice(total)}
                            </span>
                        </div>

                        <button
                            className="
                                cursor-pointer
                                mt-8 
                                w-full 
                                rounded-xl 
                                bg-(--text-primary) 
                                py-3 
                                font-medium 
                                text-(--background)
                                shadow-sm 
                                transition-all
                                duration-300
                                hover:-translate-y-0.5
                                hover:shadow-md
                                hover:opacity-100
                            "
                        >
                            Checkout
                        </button>

                        <Link
                            to="/#shop"
                            className="
                                mt-4
                                flex 
                                justify-center 
                                rounded-xl 
                                border 
                                border-(--border) 
                                py-3 
                                font-medium 
                                text-(--text-primary) 
                                transition-all
                                duration-300
                                hover:-translate-y-0.5
                                hover:shadow-sm 
                                "
                        >
                            Continue Shopping
                        </Link>
                    </aside>
                </div>
            </Container>
        </main>
    );
}

export default Cart;