import Image from "next/image";
import Link from "next/link";

export function PromoBanner() {
  return (
    <Link
      href="/products"
      aria-label="Shop the Beats Solo Air summer sale"
      className="group relative block overflow-hidden rounded-sm bg-[#9D2434] text-white shadow-[0_16px_40px_rgb(74_24_29_/_0.14)]"
    >
      <div className="grid min-h-[620px] grid-rows-[240px_220px_160px] sm:min-h-[360px] sm:grid-cols-[27%_46%_27%] sm:grid-rows-1 lg:aspect-[16/5] lg:min-h-0">
        <div className="z-10 flex flex-col justify-center px-7 py-7 sm:px-7 lg:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.08em]">
            20% Off
          </p>
          <h2 className="mt-4 text-5xl font-black leading-[0.82] sm:text-4xl lg:text-6xl">
            FIND
            <br />
            SMILE
          </h2>
          <p className="mt-5 text-xs font-medium sm:text-sm">
            15 Nov To 7 Dec
          </p>
        </div>

        <div className="relative mx-4 overflow-hidden rounded-sm bg-[#D8C89F] sm:mx-0 sm:rounded-none">
          <Image
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=92"
            alt="Premium wireless headphones"
            fill
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="object-cover saturate-[0.78] contrast-[1.05] transition duration-700 group-hover:scale-[1.03]"
            priority={false}
          />
        </div>

        <div className="z-10 flex flex-col justify-center px-7 py-7 sm:px-7 lg:px-10">
          <p className="text-xs font-bold sm:text-sm">Beats Solo Air</p>
          <h3 className="mt-2 text-3xl font-black leading-tight lg:text-4xl">
            Summer Sale
          </h3>
          <p className="mt-3 max-w-[15rem] text-xs leading-5 text-white/90 sm:text-sm">
            A standout set for work, travel and every song in between.
          </p>
          <span className="mt-5 w-fit rounded-full bg-[#FFFDF8] px-6 py-2.5 text-xs font-bold text-[#9D2434] transition duration-300 group-hover:bg-[#1D1A16] group-hover:text-white">
            Shop
          </span>
        </div>
      </div>
    </Link>
  );
}
