"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart-provider";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/cart", label: "Bag" },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const cartCount = count;

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--surface)_96%,transparent)] backdrop-blur-md">
      <div className="border-b border-[var(--line)] bg-[var(--ink)] text-[var(--surface)]">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between px-4 text-[10px] uppercase tracking-[0.16em] sm:px-8">
          <p>Complimentary delivery over $150</p>
          <p className="hidden sm:block">Curated with care</p>
        </div>
      </div>
      <div className="mx-auto flex h-16 min-w-0 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8">
        <Link href="/" className="shrink-0 font-serif text-2xl font-semibold tracking-[0.04em] text-[var(--accent-strong)]">
          H&K
        </Link>
        <nav className="flex min-w-0 shrink items-center justify-end gap-0.5 text-xs sm:gap-3 sm:text-sm">
          {links.map((link) => {
            const isCartLink = link.href === "/cart";
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-label={isCartLink ? `Cart with ${cartCount} items` : link.label}
                className={
                  isActive
                    ? "rounded-full bg-[var(--ink)] px-2 py-1.5 font-medium text-white sm:px-3"
                    : "rounded-full px-2 py-1.5 text-[var(--muted)] transition hover:bg-white/80 hover:text-[var(--ink)] sm:px-3"
                }
              >
                <span className="inline-flex items-center gap-2">
                  {link.label}
                  {isCartLink && cartCount > 0 && (
                    <span
                      aria-live="polite"
                      className="relative flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-lg ring-2 ring-white"
                    >
                      {cartCount}
                    </span>
                  )}
                </span>
              </Link>
            );
          })}
          <Link
            href="/products?q="
            className="hidden shrink-0 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)] md:block"
          >
            Search
          </Link>
          <Link
            href="/checkout"
            className="hidden shrink-0 rounded-full bg-[var(--accent)] px-3 py-2 text-xs font-medium text-white transition hover:bg-[var(--accent-hover)] sm:block"
          >
            Checkout
          </Link>
          <Link
            href="/admin"
            className="hidden shrink-0 rounded-full border border-[var(--line)] bg-white px-3 py-2 text-xs font-medium text-[var(--muted)] transition hover:text-[var(--ink)] lg:block"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
