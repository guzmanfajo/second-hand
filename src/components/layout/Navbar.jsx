
import { Link } from "react-router-dom";
import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useCurrency } from "../../context/CurrencyContext";
import Container from "../ui/Container";
import NavigationLink from "../ui/NavigationLink";

const navigationLinks = [
    { label: "Home", section: "home" },
    { label: "Shop", section: "shop" },
    { label: "About", section: "about" },
    { label: "Newsletter", section: "newsletter" },
];

function Navbar() {
    const { cart } = useCart();

    const { currency, setCurrency, isLoading } = useCurrency();

    const [isOpen, setIsOpen] = useState(false);

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    return (
        <header className="sticky top-0 z-50 border-b border-(--border) bg-(--surface)/90 backdrop-blur-md shadow-sm">
            <nav>
                <Container className="flex items-center justify-between py-5 lg:py-8">
                    <h1>
                        <NavigationLink
                            section="home"
                            className="
                                text-2xl
                                uppercase
                                tracking-[0.2em]
                                transition-opacity
                                duration-300
                                hover:opacity-70
                                sm:text-3xl
                                lg:text-4xl
                            "
                        >
                            Second Hand
                        </NavigationLink>
                    </h1>

                    <div className="flex items-center gap-4 lg:gap-8">

                        <ul className="hidden items-center gap-12 lg:flex">

                            {navigationLinks.map((link) => (
                                <li key={link.section}>
                                    <NavigationLink
                                        section={link.section}
                                        className="
                                            text-sm
                                            uppercase
                                            tracking-widest
                                            transition-opacity
                                            duration-300
                                            hover:opacity-70
                                        "
                                    >
                                        {link.label}
                                    </NavigationLink>
                                </li>
                            ))}

                        </ul>

                        {/* Currency Selector */}
                        <select
                            value={currency}
                            onChange={(event) => setCurrency(event.target.value)}
                            disabled={isLoading}
                            aria-label="Select currency"
                            className="
                                cursor-pointer
                                rounded-lg
                                border
                                border-(--border)
                                bg-(--surface)
                                px-2
                                py-2
                                text-sm
                                outline-none
                                transition-colors
                                hover:border-(--text-secondary)
                                disabled:cursor-wait
                                disabled:opacity-50
                            "
                        >
                            <option value="USD">USD</option>
                            <option value="UYU">UYU</option>
                            <option value="EUR">EUR</option>
                        </select>

                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="relative transition-all duration-300 hover:-translate-y-0.5 hover:scale-105"
                        >
                            <ShoppingBag
                                size={22}
                                strokeWidth={1.5}
                                className="transition-colors duration-200"
                            />

                            {totalItems > 0 && (
                                <span
                                    className="
                                        absolute
                                        -top-2
                                        -right-3
                                        flex h-5
                                        min-w-5
                                        items-center
                                        justify-center
                                        rounded-full
                                        bg-(--text-primary)
                                        px-1
                                        text-xs
                                        font-medium
                                        text-white
                                        transition-all
                                        duration-300
                                        animate-pulse
                                    "
                                >
                                    {totalItems > 99 ? "99+" : totalItems}
                                </span>
                            )}
                        </Link>

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="rounded p-1 transition-colors hover:bg-stone-100 lg:hidden"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? (
                                <X size={24} strokeWidth={1.5} />
                            ) : (
                                <Menu size={24} strokeWidth={1.5} />
                            )}
                        </button>
                    </div>
                </Container>
            </nav>

            {isOpen && (
                <div
                    className="
                        border-t
                        border-(--border)
                        bg-(--surface)
                        shadow-sm
                        animate-[slideDown_.25s_ease-out]
                        lg:hidden
                    "
                >
                    <ul className="flex flex-col py-4">

                        {navigationLinks.map((link) => (
                            <li key={link.section}>
                                <NavigationLink
                                    section={link.section}
                                    className="block w-full px-5 py-4 text-left text-sm uppercase tracking-widest transition-colors duration-300 hover:bg-stone-100"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </NavigationLink>
                            </li>
                        ))}

                    </ul>
                </div>
            )}
        </header>
    );
}

export default Navbar;