import type { Page } from "../types/page";

interface NavBarProps {
    page: Page;
    onNavigate: (page: Page) => void;
    onSearchClick: () => void;
}

const links: { page: Page; label: string }[] = [
    { page: "home", label: "Home" },
    { page: "explore", label: "Explore" },
    { page: "watchlist", label: "Watchlist" },
];

function NavBar({ page, onNavigate, onSearchClick }: NavBarProps) {
    return (
        <header className="sticky top-0 z-20 border-b border-line bg-paper">
            <nav className="mx-auto flex h-[84px] max-w-[1200px] items-center justify-between gap-4 px-5 md:px-10">
                {/* Logo: the projector with its beam lighting up the name */}
                <button type="button" onClick={() => onNavigate("home")} aria-label="Discover home" className="shrink-0">
                    <svg viewBox="0 0 1100 340" role="img" aria-label="Discover" className="block w-[112px] text-ink sm:w-[200px]">
                        <polygon points="318,160 318,250 1080,330 1080,80" className="fill-amber" />
                        <g fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="118" cy="118" r="34" />
                            <circle cx="200" cy="92" r="46" />
                            <path d="M104 292 L126 262 M226 292 L204 262 M92 292 H238" />
                            <rect x="70" y="150" width="190" height="112" rx="24" />
                            <rect x="104" y="184" width="92" height="28" rx="9" />
                            <path d="M260 182 L318 154 V256 L260 228 Z" className="fill-amber" />
                        </g>
                        <g fill="currentColor">
                            <circle cx="118" cy="118" r="6" />
                            <circle cx="118" cy="98" r="5" />
                            <circle cx="137" cy="111.8" r="5" />
                            <circle cx="129.8" cy="134.2" r="5" />
                            <circle cx="106.2" cy="134.2" r="5" />
                            <circle cx="99" cy="111.8" r="5" />
                            <circle cx="200" cy="92" r="7" />
                            <circle cx="200" cy="64" r="6" />
                            <circle cx="226.6" cy="83.3" r="6" />
                            <circle cx="216.5" cy="114.7" r="6" />
                            <circle cx="183.5" cy="114.7" r="6" />
                            <circle cx="173.4" cy="83.3" r="6" />
                        </g>
                        <text
                            x="366"
                            y="238"
                            textLength="620"
                            lengthAdjust="spacing"
                            fontFamily="Zilla Slab, Georgia, serif"
                            fontWeight="700"
                            fontSize="112"
                            fill="currentColor"
                        >
                            DISCOVER
                        </text>
                    </svg>
                </button>

                <div className="flex items-center gap-0 sm:gap-1">
                    {links.map((link) => (
                        <button
                            key={link.page}
                            type="button"
                            onClick={() => onNavigate(link.page)}
                            aria-current={page === link.page ? "page" : undefined}
                            className={`relative px-1.5 py-2 font-display text-[13px] font-bold uppercase tracking-[0.05em] sm:px-3.5 sm:text-[15px] sm:tracking-[0.08em] ${
                                page === link.page ? "text-ink" : "text-muted hover:text-ink"
                            }`}
                        >
                            {link.label}
                            {page === link.page && (
                                <span className="absolute bottom-0 left-1.5 right-1.5 h-[3px] bg-amber sm:left-3.5 sm:right-3.5" />
                            )}
                        </button>
                    ))}
                </div>

                <div className="hidden items-center gap-3 sm:flex">
                    <button
                        type="button"
                        onClick={onSearchClick}
                        aria-label="Search films"
                        className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card transition hover:border-ink"
                    >
                        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M20 20l-3.5-3.5" />
                        </svg>
                    </button>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-medium text-paper" aria-label="Your profile">
                        A
                    </span>
                </div>
            </nav>
        </header>
    );
}

export default NavBar;
