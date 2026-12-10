import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { SteamMark } from "./steam-mark";

export function SiteFooter() {
  return (
    <footer className="bg-[#261930] text-[#F8F4E9]">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-12 sm:px-6 lg:px-10 lg:pt-16">
        {/* Oversized inclusive Rè chá wordmark with generous top padding & line height for both accents */}
        <div className="border-b border-[#F8F4E9]/20 pt-4 pb-8 lg:pt-6 lg:pb-10">
          <p className="font-display text-[clamp(4.25rem,17.5vw,14.5rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#F8F4E9] select-none">
            Rè chá
          </p>
        </div>

        {/* Two modest link columns + Find your cup CTA */}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="grid grid-cols-2 gap-8 md:col-span-7">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#BEDB69]">
                Shop teas
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/#shop"
                    className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                  >
                    All blends
                  </Link>
                </li>
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/teas/${product.slug}`}
                      className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#BEDB69]">
                Explore
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/#ingredients"
                    className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                  >
                    Start with the leaf
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#brew-guide"
                    className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                  >
                    Brew guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#find-your-cup"
                    className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                  >
                    Tasting guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#our-approach"
                    className="text-[#F8F4E9]/90 underline-offset-4 hover:text-[#BEDB69] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BEDB69]"
                  >
                    Our approach
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between border-t border-[#F8F4E9]/15 pt-8 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <div>
              <div className="flex items-center gap-2.5">
                <SteamMark className="h-5 w-5 text-[#BEDB69]" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#BEDB69]">
                  Not sure where to begin?
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F8F4E9]/85">
                Compare Jasmine Green, Roasted Oolong, and Ginger Lemongrass
                side by side in our tasting guide.
              </p>
            </div>
            <Link
              href="/#find-your-cup"
              className="mt-6 inline-flex items-center justify-center bg-[#BEDB69] px-5 py-3 text-sm font-bold text-[#261930] transition-colors hover:bg-[#d1e78d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BEDB69]"
            >
              Find your cup
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#F8F4E9]/15 pt-6 text-xs text-[#F8F4E9]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>Rè chá — Loose-leaf tea for every kind of cup.</p>
          <p>Storefront preview</p>
        </div>
      </div>
    </footer>
  );
}
