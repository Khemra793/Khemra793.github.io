"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1800&q=88",
    alt: "Curated watch and accessories",
    eyebrow: "Curated essentials · 2026",
    title: "Objects worth choosing.",
    description:
      "Cameras, watches, fragrance and considered accessories, selected for the way they look and the way they work.",
  },
  {
    image: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=1800&q=88",
    alt: "Vintage camera",
    eyebrow: "For the everyday frame",
    title: "Carry a better story.",
    description:
      "Cameras and practical accessories chosen for detail, durability and the moments you do not want to miss.",
  },
  {
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1800&q=88",
    alt: "Luxury fragrance bottle",
    eyebrow: "Scent and style",
    title: "Make an impression.",
    description:
      "Distinctive fragrance and finishing pieces designed to become part of your personal ritual.",
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  function previous() {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  }

  function next() {
    setActive((current) => (current + 1) % slides.length);
  }

  return (
    <section className="reveal-up relative h-[440px] overflow-hidden rounded-sm bg-[var(--ink)] shadow-[0_18px_50px_rgb(29_26_22_/_0.16)] sm:h-[500px] lg:h-[560px]">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === active ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          aria-hidden={index !== active}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover scale-[1.02] transition-transform duration-[1800ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#241713]/80 via-[#241713]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-10 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d8c89f]">
              {slide.eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl leading-[0.95] sm:text-6xl">
              {slide.title}
            </h1>
            <p className="mt-4 max-w-lg text-sm text-white/80 sm:text-base">
              {slide.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="bg-white px-5 py-2.5 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--accent)] hover:text-white"
              >
                Shop collection
              </Link>
              <Link
                href="/cart"
                className="border border-[#d8c89f]/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#d8c89f] hover:bg-white/10"
              >
                View bag
              </Link>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute right-4 top-4 flex gap-2 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={previous}
          aria-label="Previous slide"
          className="flex h-10 w-10 items-center justify-center border border-white/50 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--ink)]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="flex h-10 w-10 items-center justify-center border border-white/50 bg-black/20 text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--ink)]"
        >
          →
        </button>
      </div>

      <div className="absolute bottom-5 right-5 hidden gap-2 sm:flex">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === active}
            className={`h-1 transition-all ${
              index === active ? "w-8 bg-white" : "w-4 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
