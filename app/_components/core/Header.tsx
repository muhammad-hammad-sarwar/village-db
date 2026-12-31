"use client";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AccountMenu from "@/app/_components/auth/AccountMenu";
import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useAppSelector } from "@/lib/redux/hooks";
import { store } from "@/lib/redux/store";
import { selectCartTotalQuantity } from "@/features/cart/cartSelectors";

const subscribeToCartStore = (onStoreChange: () => void) =>
  store.subscribe(onStoreChange);

const BULK_HREF = "/bulk-orders";

type NavMenuItem = { label: string; href: string };

type NavItem = {
  label: string;
  href: string;
  hasMenu?: boolean;
  menu?: NavMenuItem[];
};

const SHOP_CATEGORIES: NavMenuItem[] = [
  { label: "Snacks & Candy", href: "/shop/snacks-candy" },
  { label: "Chocolates", href: "/shop?category=Chocolates" },
  { label: "Groceries", href: "/shop/groceries" },
  { label: "Personal Care", href: "/shop/personal-care" },
  { label: "Baby Essentials", href: "/shop/baby-essentials" },
  { label: "Fresh Food", href: "/shop?category=Fresh Food" },
  { label: "Drinks", href: "/shop?category=Drinks" },
];

const SNACKS_SUBCATEGORIES = [
  "Chips & Crisps",
  "Candies",
  "Chocolates",
  "Biscuits & Cookies",
  "Gum & Mints",
] as const;

const SNACKS_SUBCATEGORY_MENU: NavMenuItem[] = SNACKS_SUBCATEGORIES.map(
  (label) => ({
    label,
    // The category page filters by ?subcategory=… (see lib/urlParams.ts),
    // mirroring how ProductCatalog's tabs build their URLs.
    href: `/shop/snacks-candy?subcategory=${encodeURIComponent(label)}`,
  }),
);

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Shop All",
    href: "/shop",
    hasMenu: true,
    menu: SHOP_CATEGORIES,
  },
  {
    label: "Snacks & Candy",
    href: "/shop/snacks-candy",
    hasMenu: true,
    menu: SNACKS_SUBCATEGORY_MENU,
  },
  { label: "Groceries", href: "/shop/groceries" },
  { label: "Personal Care", href: "/shop/personal-care" },
  { label: "Baby Essentials", href: "/shop/baby-essentials" },
  { label: "Fresh Deli", href: "/shop/fresh-deli" },
  { label: "About Us", href: "/about" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// /** Returns the href of the single most specific nav item matching the path. */
function getActiveHref(pathname: string, items: NavItem[]): string | null {
  const matches = items.filter(({ href }) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`),
  );

  if (matches.length === 0) return null;

  return matches.reduce((best, item) =>
    item.href.length > best.href.length ? item : best,
  ).href;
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
        className="h-11 w-full rounded-full border border-line bg-white py-3 pl-11 pr-12 text-sm text-ink placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/40"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-forest transition-colors hover:bg-forest-deep"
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

function HeaderView({ pathname }: { pathname: string | null }) {
  const activeHref = pathname ? getActiveHref(pathname, NAV_ITEMS) : null;
  const bulkActive = pathname ? isActivePath(pathname, BULK_HREF) : false;
  const [menuOpen, setMenuOpen] = useState(false);
  // Which desktop nav item's hover menu is open (by its href).
  const [openNavMenu, setOpenNavMenu] = useState<string | null>(null);
  const cartCount = useAppSelector(selectCartTotalQuantity);
  // The client Redux store outlives navigations, but the server always
  // re-renders with a fresh store — so read the hydration flag with a false
  // server snapshot: the badge matches the SSR HTML on every load and only
  // switches to the live count after hydration completes on the client.
  const cartHydrated = useSyncExternalStore(
    subscribeToCartStore,
    () => store.getState().cart.hydrated,
    () => false,
  );

  // Close the drawer + any open nav menu whenever the route changes — done
  // during render (React's "store information from previous renders"
  // pattern) instead of in an effect, so navigation never causes an extra
  // commit.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setOpenNavMenu(null);
  }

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
    <header className="w-full bg-paper font-sans">
      {/* Announcement bar */}
      <div className="flex min-h-[30px] items-center justify-center bg-maroon px-4 py-1.5">
        <p className="text-center text-[10px] font-medium uppercase tracking-[0.14em] text-cream sm:text-[11px] sm:tracking-[0.18em]">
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
              className="-ml-2 flex h-11 w-11 items-center justify-center rounded-xl text-forest-deep transition-colors hover:bg-cream lg:hidden"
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
                className="h-10 w-auto sm:h-12 lg:h-16.75"
                preload={true}
              />
            </Link>
          </div>

          {/* Search (desktop) */}
          <SearchForm className="hidden w-[480px] max-w-full lg:block" />

          {/* Account + cart */}
          <div className="flex items-center justify-end gap-1">
            <Suspense fallback={null}>
              <AccountMenu />
            </Suspense>
            <Link
              href="/cart"
              aria-label={
                cartHydrated
                  ? `Shopping cart, ${cartCount} items`
                  : "Shopping cart, loading"
              }
              className={`relative flex h-10.5 w-10.5 items-center justify-center rounded-xl transition-colors ${pathname == "/cart" ? "bg-maroon/10 hover:bg-maroon/15" : "hover:bg-cream"}`}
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
              {cartHydrated ? (
                <span className="absolute right-0.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-maroon px-1 text-[10px] font-semibold leading-none text-white">
                  {cartCount}
                </span>
              ) : (
                <span
                  aria-hidden
                  className="absolute right-0.5 top-1.5 h-4 w-4 animate-pulse rounded-full bg-maroon/40"
                />
              )}
            </Link>
          </div>
        </div>

        {/* Search (mobile + tablet) */}
        <SearchForm className="mt-3 w-full lg:hidden" />
      </div>

      {/* Desktop nav */}
      <nav aria-label="Main" className="hidden border-t border-line lg:block">
        <div className="mx-auto flex max-w-[1216px] items-center justify-between px-4 py-[10px] xl:px-0">
          <ul className="flex items-center">
            {NAV_ITEMS.map(({ label, href, hasMenu, menu }) => {
              const active = href === activeHref;
              return (
                <li
                  key={href}
                  className="group relative"
                  onMouseEnter={() => setOpenNavMenu(href)}
                  onMouseLeave={() => setOpenNavMenu(null)}
                  onFocus={() => setOpenNavMenu(href)}
                  onBlur={(e) => {
                    // Close only when focus leaves this item entirely
                    // (not when moving between its links).
                    if (e.currentTarget.contains(e.relatedTarget as Node))
                      return;
                    setOpenNavMenu(null);
                  }}
                >
                  <Link
                    href={href}
                    // Subcategory-style links (e.g. /shop/snacks-candy?subcategory=…)
                    // keep the same pathname, so the route-change reset below
                    // can't catch them — close on click instead.
                    onClick={() => setOpenNavMenu(null)}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium leading-[22px] transition-colors hover:bg-cream/60 ${
                      active ? "text-forest" : "text-ink"
                    }`}
                  >
                    {label}
                    {hasMenu && (
                      <ChevronDown
                        className={`w-2.5 opacity-60 transition-transform duration-150 ${
                          openNavMenu === href
                            ? "rotate-180"
                            : "group-hover:rotate-180"
                        }`}
                      />
                    )}

                    {active && (
                      <span className="absolute inset-x-3.5 bottom-1 h-px bg-forest" />
                    )}
                  </Link>

                  {menu && (
                    <div
                      className={`absolute left-0 top-full z-40 transition-all duration-150 ${
                        openNavMenu === href
                          ? "visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible translate-y-1 opacity-0"
                      }`}
                    >
                      <ul
                        role="menu"
                        className="min-w-[190px] rounded-card border border-line bg-white p-2 shadow-card"
                      >
                        {menu.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setOpenNavMenu(null)}
                              role="menuitem"
                              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-cream"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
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
                ? "border-forest bg-forest text-cream"
                : "border-line bg-cream text-forest-deep hover:border-forest"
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
          className={`absolute inset-0 bg-forest-deep/50 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 left-0 flex w-[85%] max-w-[340px] flex-col bg-paper shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <Link href="/" aria-label="Village DB Food Mart home">
              <Image
                src="/village-db-food-mart-logo.svg"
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
              className="flex h-11 w-11 items-center justify-center rounded-xl text-forest-deep transition-colors hover:bg-cream"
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
                const active = isActivePath(pathname ?? "/", href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center rounded-lg px-4 py-3 text-[15px] font-medium transition-colors ${
                        active
                          ? "bg-cream text-forest"
                          : "text-ink hover:bg-cream/60"
                      }`}
                    >
                      {active && (
                        <span className="absolute inset-y-2 left-0 w-[3px] rounded-full bg-forest" />
                      )}
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-line p-4">
            <Link
              href={BULK_HREF}
              aria-current={bulkActive ? "page" : undefined}
              className={`flex h-12 w-full items-center justify-center gap-2 rounded-full border text-sm font-semibold transition-colors ${
                bulkActive
                  ? "border-forest bg-forest text-cream"
                  : "border-line bg-cream text-forest-deep"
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

function HeaderWithPath() {
  const pathname = usePathname() ?? "/";
  return <HeaderView pathname={pathname} />;
}

export default function Header() {
  return (
    <Suspense fallback={<HeaderView pathname={null} />}>
      <HeaderWithPath />
    </Suspense>
  );
}
