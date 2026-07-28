function Button({
    children,
    href,
    type = "button",
    className = "",
    onClick,
}) {
    const baseClasses =
        "inline-block cursor-pointer border border-(--text-primary) px-9 py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:bg-(--text-primary) hover:text-white";

        if (href) {
            return (
                <a
                    href={href}
                    className={`${baseClasses} ${className}`}
                >
                    {children}
                </a>
            );
        }

        return (
            <button
                type={type}
                className={`${baseClasses} ${className}`}
                onClick={onClick}
            >
                {children}
            </button>
        );
}

export default Button;