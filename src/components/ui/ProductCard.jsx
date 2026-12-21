import { Link } from "react-router-dom";
import { useCurrency } from "../../context/CurrencyContext";

function ProductCard({ product }) {
    const { formatPrice } = useCurrency();

    const {
        id,
        name,
        price,
        size,
        category,
        image,
    } = product;

    return (
        <Link to={`/products/${id}`}>
            <article className="
                        group
                        flex
                        h-full
                        flex-col
                        rounded-lg
                        border
                        border-(--border)
                        bg-(--surface)
                        p-4
                        shadow-sm
                        transition-all
                        duration-500
                        hover:-translate-y-2
                        hover:border-(--accent)
                        hover:shadow-lg
                        lg:p-5
                    "
            >
                <img
                    src={image}
                    alt={name}
                    className="
                        aspect-4/5
                        w-full
                        rounded
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-103
                    "
                />

                <div className="flex flex-1 flex-col pt-7">
                    <div>
                        <h3 className="min-h-14 text-2xl md:min-h-16 md:text-3xl">
                            {name}
                        </h3>

                        <p className="mt-2 text-sm uppercase tracking-[0.2em] text-(--text-secondary)">
                            {category} · Size {size}
                        </p>
                    </div>

                    <p className="
                            mt-auto
                            pt-4
                            text-lg
                            font-medium
                            tracking-wide
                            transition-colors
                            duration-300
                            group-hover:text-stone-700
                            md:pt-6
                            md:text-xl
                        "
                    >
                        {formatPrice(price)}
                    </p>
                </div>
            </article>
        </Link>
    );
}

export default ProductCard;