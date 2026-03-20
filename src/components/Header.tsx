"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { IconButton } from "@/components/ui";
import { StateFilter } from "./StateFilter";

interface NavChild {
  href: string;
  label: string;
}

interface NavItem {
  href: string;
  label: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/questionnaire", label: "Build My Plan" },
  { href: "/programs", label: "Programs" },
  { href: "/investments", label: "ABLE & Trusts" },
  {
    href: "/resources",
    label: "Resources",
    children: [
      { href: "/resources/waitlists", label: "Waitlist Tracker" },
      { href: "/resources/directory", label: "Direct Directory" },
      { href: "/resources/eligibility", label: "Eligibility Quiz" },
      { href: "/resources/checklists", label: "Document Checklists" },
      { href: "/resources/organizations", label: "Organizations" },
    ],
  },
];

function navHref(href: string, state: string | null): string {
  if (!state) return href;
  const sep = href.includes("?") ? "&" : "?";
  return `${href}${sep}state=${encodeURIComponent(state)}`;
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DropdownNavItem({
  item,
  state,
  isActive,
}: {
  item: NavItem;
  state: string | null;
  isActive: boolean;
}) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleLeave = () => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        href={navHref(item.href, state)}
        className={`inline-flex items-center gap-1 rounded px-1 py-0.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
          isActive ? "text-brand-700" : "text-gray-600 hover:text-brand-600"
        }`}
      >
        {item.label}
        <ChevronDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </Link>

      {open && (
        <div className="absolute left-1/2 top-full z-50 pt-2 -translate-x-1/2">
          <div className="min-w-[200px] rounded-lg border border-brand-200/60 bg-white py-1.5 shadow-m3-2">
            {item.children!.map((child) => (
              <Link
                key={child.href}
                href={navHref(child.href, state)}
                className="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-brand-50 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NavLinks() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const state = searchParams?.get("state") ?? null;
  return (
    <>
      {navItems.map((item) => {
        const isActive = pathname === item.href || (pathname?.startsWith(item.href + "/") ?? false);

        if (item.children) {
          return (
            <DropdownNavItem key={item.href} item={item} state={state} isActive={isActive} />
          );
        }

        return (
          <Link
            key={item.href}
            href={navHref(item.href, state)}
            className={`rounded px-1 py-0.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ${
              isActive && item.href !== "/" ? "text-brand-700" : item.href === "/" && pathname === "/" ? "text-brand-700" : "text-gray-600 hover:text-brand-600"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function MobileNavLinks({ setMenuOpen }: { setMenuOpen: (v: boolean) => void }) {
  const searchParams = useSearchParams();
  const state = searchParams?.get("state") ?? null;
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(href)) next.delete(href);
      else next.add(href);
      return next;
    });
  };

  return (
    <>
      {navItems.map((item) => {
        if (item.children) {
          const isExpanded = expandedItems.has(item.href);
          return (
            <div key={item.href}>
              <div className="flex items-center">
                <Link
                  href={navHref(item.href, state)}
                  className="flex-1 rounded-lg px-3 py-2.5 text-gray-700 hover:bg-brand-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  onClick={() => toggleExpanded(item.href)}
                  className="rounded-lg p-2.5 text-gray-500 hover:bg-brand-100 hover:text-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  aria-label={isExpanded ? `Collapse ${item.label}` : `Expand ${item.label}`}
                  aria-expanded={isExpanded}
                >
                  <ChevronDown className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                </button>
              </div>
              {isExpanded && (
                <div className="ml-4 flex flex-col gap-0.5 border-l-2 border-brand-200/60 pl-2">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={navHref(child.href, state)}
                      className="rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-brand-100 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      onClick={() => setMenuOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={navHref(item.href, state)}
            className="rounded-lg px-3 py-2.5 text-gray-700 hover:bg-brand-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HeaderInner menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
  );
}

function HeaderInner({
  menuOpen,
  setMenuOpen,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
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
          <StateFilter />
          <nav aria-label="Main navigation" className="flex items-center gap-5">
            <NavLinks />
          </nav>
        </div>

        <IconButton
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden
          >
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </IconButton>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden ${menuOpen ? "block" : "hidden"}`}
        role="region"
        aria-label="Mobile menu"
      >
        <div className="border-t border-brand-200/60 bg-white/80 px-4 py-3 shadow-m3-1">
          <StateFilter />
        </div>
        <nav className="flex flex-col gap-0.5 bg-brand-50/50 px-2 py-2" aria-label="Main navigation">
          <MobileNavLinks setMenuOpen={setMenuOpen} />
        </nav>
      </div>
    </header>
  );
}
