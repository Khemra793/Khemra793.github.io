import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/hero-carousel";
import { ProductCard } from "@/components/product-card";
import { PromoBanner } from "@/components/promo-banner";
import { products } from "@/lib/products";

const categories = [
  { name: "Cameras", label: "Capture", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85", color: "bg-[#202124]" },
  { name: "Watches", label: "Timepieces", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85", color: "bg-[#eccb62]" },
  { name: "Fragrance", label: "Perfume", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85", color: "bg-[#f04b50]" },
  { name: "Accessories", label: "Essentials", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", color: "bg-[#5e80e6]" },
];

const news = [
  { title: "How to choose a camera for everyday use", date: "October 5, 2026", image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=900&q=85" },
  { title: "A practical guide to fragrance layering", date: "October 5, 2026", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85" },
  { title: "Building a small collection that lasts", date: "October 5, 2026", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85" },
];

export default function Home() {
  const bestsellers = products.slice(0, 8);

  return (
    <div className="space-y-10 pb-10 sm:space-y-12">
      <HeroCarousel />

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/products?category=${encodeURIComponent(category.name)}`}
            className={`group relative h-44 overflow-hidden ${category.color} sm:h-52`}
          >
            <Image src={category.image} alt={category.name} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-xs uppercase tracking-[0.18em]">{category.label}</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold">{category.name}</h2>
              <span className="mt-3 inline-block border-b border-white pb-1 text-xs font-semibold">Discover</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-4">
        {[['Free shipping', 'On qualifying orders'], ['Easy returns', 'Within 30 days'], ['Secure payment', 'Protected checkout'], ['Expert support', 'Ready to help']].map(([title, detail]) => (
          <div key={title} className="bg-[var(--surface)] px-3 py-5 text-center sm:px-5">
            <p className="text-xs font-bold sm:text-sm">{title}</p>
            <p className="mt-1 text-[10px] text-[var(--muted)] sm:text-xs">{detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-4">
        <PromoBanner />
        <Link href="/products" className="relative min-h-72 overflow-hidden rounded-xl bg-[#72bba3] text-white">
          <div className="absolute inset-0 bg-gradient-to-r from-[#72bba3] via-[#72bba3]/95 to-transparent" />
          <div className="relative flex h-full min-h-72 flex-col justify-center p-7 sm:p-10">
            <p className="text-xs font-bold uppercase">Fresh picks</p>
            <h2 className="mt-2 max-w-sm text-4xl font-black leading-[0.9] sm:text-5xl">HAPPY HOUR</h2>
            <span className="mt-6 w-fit bg-white px-5 py-2.5 text-xs font-bold text-[var(--ink)]">Discover</span>
          </div>
        </Link>
      </section>

      <section className="reveal-up reveal-delay-2">
        <div className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">Selected with care</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Best Seller Products</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-7 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--accent)]">Notes from H&K</p>
          <h2 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">Recent Journal</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {news.map((article) => (
            <article key={article.title} className="border border-[var(--line)] bg-[var(--surface)]">
              <div className="relative h-52 overflow-hidden">
                <Image src={article.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <p className="text-xs text-[var(--muted)]">{article.date}</p>
                <h3 className="mt-3 font-bold">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Short reads on choosing, using and caring for the objects you keep close.</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
