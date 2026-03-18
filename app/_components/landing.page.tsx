import Image from "next/image";

export default function LandingPage() {
    return (
        <main className="bg-[#090a0d] text-stone-100">
            <section
                className="relative grid min-h-screen w-full place-items-center overflow-hidden"
                aria-label="Hero section"
            >
                <video
                    className="absolute inset-0 h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                >
                    <source src="/background.mp4" type="video/mp4" />
                </video>

                <div
                    className="absolute inset-0 bg-[linear-gradient(115deg,rgba(8,8,12,0.88)_8%,rgba(24,14,4,0.56)_45%,rgba(4,4,6,0.92)_100%)]"
                    aria-hidden="true"
                />

                <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-32 text-center text-white sm:px-8">
                    <p className="mb-5 rounded-full border border-amber-100/35 bg-black/35 px-4 py-2 text-xs uppercase tracking-[0.3em] backdrop-blur-sm">
                        Bespoke Residential Design
                    </p>

                    <div className="mb-8 flex w-full max-w-sm items-center justify-center rounded-2xl border border-amber-200/45 bg-black/35 px-6 py-6 backdrop-blur-sm">
                        <div className="grid h-24 w-24 place-items-center overflow-hidden rounded-full border border-amber-300/50 bg-black/35 shadow-[0_0_45px_rgba(245,158,11,0.25)] sm:h-28 sm:w-28">
                            <Image
                                src="/images/royal_logo.jpeg"
                                alt="Royal Novera logo"
                                width={112}
                                height={112}
                                className="h-full w-full object-cover"
                                priority
                            />
                        </div>
                        <div className="ml-4 text-left">
                            <p className="text-xs uppercase tracking-[0.2em] text-amber-100/80">Royal Novera</p>
                            <p className="mt-1 text-sm text-stone-200">Interior and Exterior Studio</p>
                        </div>
                    </div>

                    <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
                        Crafted Interior and Exterior Design for Distinctive Homes
                    </h1>

                    <p className="mt-6 max-w-2xl text-sm leading-relaxed text-stone-100 sm:text-base">
                        Royal Novera Studio transforms homes into cohesive design experiences. We curate premium interior aesthetics and striking exterior identities that feel timeless, warm, and uniquely yours.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                        <a
                            href="#collections"
                            className="rounded-full bg-gradient-to-r from-amber-200 to-amber-500 px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-stone-900 transition hover:from-amber-100 hover:to-amber-300"
                        >
                            Explore Portfolio
                        </a>
                        <a
                            href="#approach"
                            className="rounded-full border border-amber-100/45 bg-black/35 px-7 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-stone-100 transition hover:bg-black/55"
                        >
                            Our Process
                        </a>
                    </div>
                </div>
            </section>

            <section id="collections" className="mx-auto max-w-6xl px-6 py-20 sm:px-8">
                <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-amber-300">Featured Collections</p>
                        <h2 className="mt-3 text-3xl font-semibold text-stone-100 sm:text-4xl">
                            Signature Spaces We Design
                        </h2>
                    </div>
                    <p className="max-w-xl text-sm leading-relaxed text-stone-400 sm:text-base">
                        From serene living rooms to impressive facades, every concept balances architecture, materials, and natural light.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <article className="group overflow-hidden rounded-3xl border border-amber-100/10 bg-[#111318] shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
                        <div className="relative h-56">
                            <Image
                                src="/images/design1.jpeg"
                                alt="Interior design showcase"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Interiors</p>
                            <h3 className="mt-2 text-2xl font-semibold text-stone-100">Warm Modern Living</h3>
                            <p className="mt-3 text-sm leading-relaxed text-stone-400">
                                Layered textures, custom storage, and balanced palettes designed for relaxed everyday elegance.
                            </p>
                        </div>
                    </article>

                    <article className="group overflow-hidden rounded-3xl border border-amber-100/10 bg-[#111318] shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
                        <div className="relative h-56">
                            <Image
                                src="/images/design2.jpeg"
                                alt="Exterior design showcase"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Exteriors</p>
                            <h3 className="mt-2 text-2xl font-semibold text-stone-100">Elegant Street Presence</h3>
                            <p className="mt-3 text-sm leading-relaxed text-stone-400">
                                Facade compositions that pair structure and landscaping to create lasting first impressions.
                            </p>
                        </div>
                    </article>

                    <article className="group overflow-hidden rounded-3xl border border-amber-100/10 bg-[#111318] shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
                        <div className="h-56 bg-[linear-gradient(145deg,#3d454f_0%,#20242a_72%)]" />
                        <div className="p-6">
                            <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Renovation</p>
                            <h3 className="mt-2 text-2xl font-semibold text-stone-100">Total Home Refresh</h3>
                            <p className="mt-3 text-sm leading-relaxed text-stone-400">
                                End-to-end redesign plans that reimagine outdated spaces into cohesive contemporary homes.
                            </p>
                        </div>
                    </article>
                </div>
            </section>

            <section id="approach" className="bg-[linear-gradient(180deg,#0d0f13_0%,#12151b_100%)] py-20">
                <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:px-8 lg:grid-cols-[1.2fr_1fr]">
                    <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-amber-300">Our Design Approach</p>
                        <h2 className="mt-3 text-3xl font-semibold text-stone-100 sm:text-4xl">
                            We Design Around Lifestyle, Not Trends
                        </h2>
                        <div className="mt-8 space-y-5">
                            <div className="rounded-2xl border border-amber-100/10 bg-[#12161d] p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">01 Discovery</p>
                                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                                    We map your lifestyle, routines, and architectural context to build the right design direction.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-amber-100/10 bg-[#12161d] p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">02 Visualization</p>
                                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                                    Moodboards, material combinations, and detail studies help you confidently preview the final result.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-amber-100/10 bg-[#12161d] p-5">
                                <p className="text-xs uppercase tracking-[0.22em] text-stone-400">03 Delivery</p>
                                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                                    A complete execution package for smooth implementation by your selected build partners.
                                </p>
                            </div>
                        </div>
                    </div>

                    <aside className="rounded-3xl border border-amber-100/10 bg-[#111318] p-7 shadow-[0_16px_50px_rgba(0,0,0,0.45)]">
                        <p className="text-xs uppercase tracking-[0.22em] text-amber-300">Design Philosophy</p>
                        <blockquote className="mt-4 text-lg leading-relaxed text-stone-100">
                            "A beautiful home should feel composed from the curb to the corner of every room."
                        </blockquote>
                        <p className="mt-6 text-sm leading-relaxed text-stone-400">
                            We shape homes where exterior architecture and interior atmosphere tell the same story.
                        </p>
                    </aside>
                </div>
            </section>
        </main>
    );
}