import Link from "next/link";

interface NavItem {
  href: string;
  label: string;
  hasDropdown?: boolean;
}

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/questionnaire", label: "Build My Plan" },
  { href: "/programs", label: "Programs" },
  { href: "/investments", label: "ABLE & Trusts" },
  { href: "/resources", label: "Resources", hasDropdown: true },
];

/**
 * Static header used as Suspense fallback. Must match Header DOM structure
 * exactly to avoid hydration "removeChild" errors when the real Header mounts.
 */
export function HeaderFallback() {
  return (
    <header
      className="sticky top-0 z-50 flex min-h-16 flex-col justify-center shadow-m3-1"
      style={{ backgroundColor: "var(--m3-surface-container, #f0f9f4)" }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="text-xl font-bold text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          HLPRZ
        </Link>

        <div className="hidden md:flex md:items-center md:gap-6">
          <div className="h-8 w-20 rounded-md border border-brand-200 bg-white md:w-32" aria-hidden />
          <nav aria-label="Main navigation" className="flex items-center gap-5">
            {navItems.map(({ href, label, hasDropdown }) =>
              hasDropdown ? (
                <div key={href} className="relative">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 rounded px-1 py-0.5 text-sm font-medium text-gray-600 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  >
                    {label}
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              ) : (
                <Link
                  key={href}
                  href={href}
                  className="rounded px-1 py-0.5 text-sm font-medium text-gray-600 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  {label}
                </Link>
              )
            )}
          </nav>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          className="rounded p-2 md:hidden"
          style={{ visibility: "hidden" }}
          tabIndex={-1}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className="hidden md:hidden"
        role="region"
        aria-label="Mobile menu"
      >
        <div className="border-t border-brand-200/60 bg-white/80 px-4 py-3 shadow-m3-1">
          <div className="h-8 w-24 rounded-md border border-brand-200 bg-white" aria-hidden />
        </div>
        <nav className="flex flex-col gap-0.5 bg-brand-50/50 px-2 py-2" aria-label="Main navigation">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3 py-2.5 text-sm text-gray-700"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
