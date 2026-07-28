import Container from "../ui/Container";
import Button from "../ui/Button";

function Newsletter() {
    return (
        <section id="newsletter" className="scroll-mt-20 bg-(--section)">
            
            <Container className="py-20 lg:py-28 xl:py-36">

                <div className="mx-auto max-w-3xl text-center">

                    <p className="mb-4 text-sm uppercase tracking-[0.3em] text-(--text-secondary)">
                        Newsletter
                    </p>

                    <h2 className="mb-6 text-4xl md:text-5xl xl:mb-8 xl:text-6xl">
                        Stay Updated
                    </h2>

                    <p className="mb-10 leading-7 text-(--text-secondary) md:leading-8 lg:mb-12">
                        Be the first to discover new arrivals, curated collections
                        and exclusive vintage finds.
                    </p>

                    <div
                        className="
                            mx-auto
                            mt-12
                            max-w-3xl
                            rounded-2xl
                            border
                            border-(--border)
                            bg-(--surface)
                            p-6
                            shadow-sm
                        "
                    >
                        <form className="flex flex-col gap-4 sm:flex-row">

                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="
                                    flex-1
                                    rounded-lg
                                    border
                                    border-(--border)
                                    bg-(--surface)
                                    px-6
                                    py-4
                                    outline-none
                                    transition-all
                                    duration-300
                                    focus:border-(--text-primary)
                                    focus:shadow-sm
                                "
                            />

                            <Button
                                type="submit"
                                className="w-full sm:w-auto"
                            >
                                Subscribe
                            </Button>

                        </form>
                    </div>

                </div>

            </Container>
        </section>
    );
}

export default Newsletter;