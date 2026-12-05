"use client";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const BULK_HREF = "/bulk-orders";

type NavItem = { label: string; href: string; hasMenu?: boolean };

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop", hasMenu: true },
  { label: "Snacks & Candy", href: "/shop/snacks-candy", hasMenu: true },
  { label: "Groceries", href: "/groceries" },
  { label: "Personal Care", href: "/personal-care" },
  { label: "Baby Essentials", href: "/baby-essentials" },
  { label: "Fresh Deli", href: "/fresh-deli" },
  { label: "About Us", href: "/about" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const BulkIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.08"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M2.1 1.1h8.8v10.8H2.1zM2.1 3.25h8.8M4.3 5.4a2.2 2.2 0 0 0 4.4 0" />
  </svg>
);

function SearchForm({ className = "" }: { className?: string }) {
  return (
    <form
      role="search"
      className={`relative h-11 ${className}`}
      onSubmit={(e) => e.preventDefault()}
    >
      <svg
        className="absolute left-4 top-1/2 -translate-y-1/2"
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        aria-hidden
      >
        <circle cx="7.9" cy="7.9" r="4.9" stroke="#77766F" strokeWidth="1.42" />
        <path
          d="m11.8 11.8 3.2 3.2"
          stroke="#77766F"
          strokeWidth="1.42"
          strokeLinecap="round"
        />
      </svg>
      <input
        type="search"
        placeholder="Search snacks, groceries, and more..."
        className="h-11 w-full rounded-full border border-[#E8E3D9] bg-white py-3 pl-11 pr-12 text-sm text-[#292923] placeholder:text-[#77766F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D2B]/40"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#173D2B] transition-colors hover:bg-[#102D20]"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden>
          <path
            d="M3.1 7.5h8.8M8.1 3.75l3.8 3.75-3.8 3.75"
            stroke="#F4EBD8"
            strokeWidth="1.375"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}

export default function Header({ cartCount = 0 }: { cartCount?: number }) {
  const pathname = usePathname() ?? "/";
  const bulkActive = isActivePath(pathname, BULK_HREF);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the drawer whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while the drawer is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close if the viewport grows to desktop while open
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="w-full bg-[#FAF8F2] font-sans">
      {/* Announcement bar */}
      <div className="flex min-h-[30px] items-center justify-center bg-[#762D35] px-4 py-1.5">
        <p className="text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4EBD8] sm:text-[11px] sm:tracking-[0.18em]">
          ✓ Your neighborhood store for everyday essentials &amp; fresh
          favorites
        </p>
      </div>

      {/* Top row */}
      <div className="mx-auto max-w-[1216px] px-4 py-3 lg:py-[18px] xl:px-0">
        <div className="flex items-center justify-between gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Hamburger (mobile + tablet) */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className="-ml-2 flex h-11 w-11 items-center justify-center rounded-xl text-[#102D20] transition-colors hover:bg-[#F4EBD8] lg:hidden"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M3.5 6h15M3.5 11h15M3.5 16h15" />
              </svg>
            </button>

            <Link
              href="/"
              aria-label="Village DB Food Mart home"
              className="flex items-center"
            >
              <Image
                src="/village-db-food-mart-logo.svg"
                alt="Village DB Food Mart"
                width={201}
                height={67}
                className="h-10 w-auto sm:h-12 lg:h-[67px]"
              />
            </Link>
          </div>

          {/* Search (desktop) */}
          <SearchForm className="hidden w-[480px] max-w-full lg:block" />

          {/* Account + cart */}
          <div className="flex items-center justify-end gap-1">
            <Link
              href="/account"
              aria-label="Account"
              className="flex h-[42px] w-[42px] items-center justify-center rounded-xl transition-colors hover:bg-[#F4EBD8]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="#102D20"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <circle cx="10" cy="6" r="3" />
                <path d="M3.5 17.5v-1.2a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v1.2" />
              </svg>
            </Link>
            <Link
              href="/cart"
              aria-label={`Shopping cart, ${cartCount} items`}
              className={`relative flex h-10.5 w-10.5 items-center justify-center rounded-xl transition-colors ${pathname == "/cart" ? "bg-red-100 hover:bg-red-50" : "hover:bg-cream"}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="#102D20"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M2.5 3.3h2.2l1.9 8.6h8.2l1.7-6.3H5.4" />
                <circle cx="7" cy="16.5" r="1" />
                <circle cx="14.5" cy="16.5" r="1" />
              </svg>
              <span className="absolute right-1.5 top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#762D35] px-[5px] text-[11px] font-semibold leading-none text-white">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Search (mobile + tablet) */}
        <SearchForm className="mt-3 w-full lg:hidden" />
      </div>

      {/* Desktop nav */}
      <nav
        aria-label="Main"
        className="hidden border-t border-[#E8E3D9] lg:block"
      >
        <div className="mx-auto flex max-w-[1216px] items-center justify-between px-4 py-[10px] xl:px-0">
          <ul className="flex items-center">
            {NAV_ITEMS.map(({ label, href, hasMenu }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium leading-[22px] transition-colors hover:bg-[#F4EBD8]/60 ${
                      active ? "text-[#173D2B]" : "text-[#292923]"
                    }`}
                  >
                    {label}
                    {hasMenu && <ChevronDown className="w-2.5 opacity-60" />}

                    {active && (
                      <span className="absolute inset-x-3.5 bottom-1 h-px bg-[#173D2B]" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Bulk Orders: cream pill by default, inverted on the bulk page */}
          <Link
            href={BULK_HREF}
            aria-current={bulkActive ? "page" : undefined}
            className={`flex h-[38px] items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13px] font-semibold transition-colors ${
              bulkActive
                ? "border-[#173D2B] bg-[#173D2B] text-[#F4EBD8]"
                : "border-[#E8E3D9] bg-[#F4EBD8] text-[#102D20] hover:border-[#173D2B]"
            }`}
          >
            <BulkIcon />
            Bulk Orders
          </Link>
        </div>
      </nav>

      {/* Mobile / tablet drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-[#102D20]/50 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-[340px] flex-col bg-[#FAF8F2] shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#E8E3D9] px-4 py-3">
            <Link href="/" aria-label="Village DB Food Mart home">
              <Image
                src="/village-db-food-mart-logo.png"
                alt="Village DB Food Mart"
                width={201}
                height={67}
                className="h-10 w-auto"
              />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-[#102D20] transition-colors hover:bg-[#F4EBD8]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="m4.5 4.5 11 11M15.5 4.5l-11 11" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ label, href }) => {
                const active = isActivePath(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center rounded-lg px-4 py-3 text-[15px] font-medium transition-colors ${
                        active
                          ? "bg-[#F4EBD8] text-[#173D2B]"
                          : "text-[#292923] hover:bg-[#F4EBD8]/60"
                      }`}
                    >
                      {active && (
                        <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-[#173D2B]" />
                      )}
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-[#E8E3D9] p-4">
            <Link
              href={BULK_HREF}
              aria-current={bulkActive ? "page" : undefined}
              className={`flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors ${
                bulkActive
                  ? "border-[#173D2B] bg-[#173D2B] text-[#F4EBD8]"
                  : "border-[#E8E3D9] bg-[#F4EBD8] text-[#102D20]"
              }`}
            >
              <BulkIcon />
              Bulk Orders
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
