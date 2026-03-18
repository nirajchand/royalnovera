import Image from "next/image";

export default function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-amber-100/20 bg-[rgba(12,12,13,0.7)] px-4 py-3 backdrop-blur-xl sm:px-7">
                <div className="flex items-center gap-4">
                    <div className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-amber-200/50 bg-stone-950">
                        <Image
                            src="/images/royal_logo.jpeg"
                            alt="Royal Novera logo"
                            width={44}
                            height={44}
                            className="h-full w-full object-cover"
                            priority
                        />
                    </div>

                    <div className="hidden h-11 min-w-[148px] items-center justify-center overflow-hidden rounded-md border border-amber-300/45 bg-black/25 px-2 sm:flex">
                        <Image
                            src="/images/royal_logo.jpeg"
                            alt="Royal Novera brand logo"
                            width={130}
                            height={34}
                            className="h-8 w-auto object-contain"
                        />
                    </div>

                    <div>
                        <p className="text-[11px] uppercase tracking-[0.28em] text-amber-200/80">Interior + Exterior</p>
                        <p className="text-base font-semibold text-stone-100 sm:text-lg">Royal Novera Studio</p>
                    </div>
                </div>

                <div className="hidden items-center gap-7 text-sm font-medium text-stone-300 md:flex">
                    <a href="#collections" className="transition hover:text-amber-100">
                        Collections
                    </a>
                    <a href="#approach" className="transition hover:text-amber-100">
                        Approach
                    </a>
                    <a href="#contact" className="transition hover:text-amber-100">
                        Contact
                    </a>
                </div>

                <a
                    href="#collections"
                    className="rounded-full border border-amber-200/35 bg-gradient-to-r from-amber-200 to-amber-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-900 transition hover:from-amber-100 hover:to-amber-300"
                >
                    View Designs
                </a>
            </nav>
        </header>
    );
}