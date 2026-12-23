import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-8 md:grid-cols-[1fr_1fr_1.4fr]">
        <div>
          <p className="text-lg font-black tracking-[0.08em] text-[var(--ink)]">H&K</p>
          <p className="mt-3 max-w-xs text-sm text-[var(--muted)]">Cameras, watches, fragrance and everyday objects.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm text-[var(--muted)]">
          <Link href="/products">Shop</Link>
          <Link href="/cart">Bag</Link>
          <Link href="/checkout">Checkout</Link>
          <Link href="/admin">Admin</Link>
        </div>
        <div>
          <p className="font-bold text-[var(--ink)]">Subscribe for updates</p>
          <form className="mt-3 flex border-b border-[var(--ink)]">
            <input aria-label="Email address" type="email" placeholder="Email address" className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none" />
            <button type="submit" className="px-2 text-xs font-bold uppercase">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-xs text-[var(--muted)] sm:px-8">
          <p>© 2026 H&K Shop</p>
          <p>Secure shopping</p>
        </div>
      </div>
    </footer>
  );
}
