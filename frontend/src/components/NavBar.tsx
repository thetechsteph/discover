import type { Page } from "../types/page";

interface NavBarProps {
    page: Page;
    onNavigate: (page: Page) => void;
    watchlistCount: number;
}

const links: { page: Page; label: string }[] = [
    { page: "home", label: "Home" },
    { page: "explore", label: "Explore" },
    { page: "watchlist", label: "Watchlist" },
];

function NavBar({ page, onNavigate, watchlistCount }: NavBarProps) {
    return (
        <header className="sticky top-0 z-20 border-b border-neutral-200 bg-cream">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
                <button
                    type="button"
                    onClick={() => onNavigate("home")}
                    className="font-display text-2xl font-bold tracking-tight"
                >
                    Discover<span className="text-yellow-500">.</span>
                </button>

                <div className="flex items-center gap-1 text-sm font-medium sm:gap-3 md:gap-6">
                    {links.map((link) => (
                        <button
                            key={link.page}
                            type="button"
                            onClick={() => onNavigate(link.page)}
                            aria-current={page === link.page ? "page" : undefined}
                            className={`border-b-2 px-2 py-1 transition ${
                                page === link.page
                                    ? "border-yellow-500 text-neutral-900"
                                    : "border-transparent text-neutral-500 hover:text-neutral-900"
                            }`}
                        >
                            {link.label}
                            {link.page === "watchlist" && watchlistCount > 0 && (
                                <span className="ml-1.5 rounded-full bg-yellow-500 px-1.5 py-0.5 text-xs font-semibold text-neutral-950">
                                    {watchlistCount}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </nav>
        </header>
    );
}

export default NavBar;
