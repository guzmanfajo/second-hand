import NavigationLink from "../ui/NavigationLink";
import Container from "../ui/Container";

const footerLinks = [
    { label: "Home", section: "home" },
    { label: "Shop", section: "shop" },
    { label: "About", section: "about" },
    { label: "Newsletter", section: "newsletter" },
];

function Footer() {
    return (
        <footer className="bg-(--text-primary) text-white">

            <Container className="py-14 lg:py-20">

                <div className="flex flex-col items-center">

                    <h2 className="mb-10">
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
                    </h2>

                    <ul className="mb-8 flex flex-wrap justify-center gap-x-8 gap-y-4 lg:mb-10 lg:gap-12">
                        {footerLinks.map((link) => (
                            <li key={link.section}>
                                <NavigationLink
                                    section={link.section}
                                    className="text-sm uppercase tracking-widest transition-all duration-300 hover:text-stone-300"
                                >
                                    {link.label}
                                </NavigationLink>
                            </li>
                        ))}
                    </ul>

                    <p className="text-center text-sm text-gray-300">
                        © 2026 Second Hand. Crafted with React & Tailwind CSS.
                    </p>

                </div>

            </Container>
        </footer>
    );
}

export default Footer;