"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index?: number;
}) {
  const delay = `${Math.min(index ?? 0, 8) * 70}ms`;
  const [imageSrc, setImageSrc] = useState(product.image);
  const isLowStock = product.stock <= 10;
  const shortDescription =
    product.description.length > 64
      ? `${product.description.slice(0, 64)}...`
      : product.description;

  return (
    <Link
      href={`/products/${product.id}`}
      className="group reveal-up block"
      style={{ animationDelay: delay }}
    >
      <article className="relative h-full overflow-hidden border border-[var(--line)] bg-[var(--surface)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgb(23_23_20_/_0.10)]">
        {isLowStock && (
          <span className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-[9px] font-bold text-white">Sale</span>
        )}
        <div className="relative aspect-square overflow-hidden bg-[#f5f5f3]">
          <Image
            src={imageSrc}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-[900ms] group-hover:scale-[1.1]"
            onError={() => setImageSrc("/uploads/17f09069-a65d-42c4-b432-0517bee80618.jpg")}
          />
        </div>
        <div className="p-3 sm:p-4">
          <p className="truncate text-[11px] font-semibold text-[var(--muted)]">{product.category}</p>
          <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold leading-5 text-[var(--ink)] sm:text-base">
            {product.name}
          </h3>
          <p className="mt-2 hidden text-xs text-[var(--muted)] sm:line-clamp-2">{shortDescription}</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm font-black text-[var(--ink)] sm:text-base">{formatMoney(product.price)}</p>
            <span className="text-[10px] font-bold uppercase text-[var(--accent)]">View</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
