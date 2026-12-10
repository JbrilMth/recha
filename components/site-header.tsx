"use client";

import Link from "next/link";
import { useBag } from "./bag-provider";

export function SiteHeader() {
  const { totalCount, openBag } = useBag();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F4E9]">
      {/* Thin plum utility strip */}
      <div className="bg-[#261930] px-4 py-2 text-center text-xs font-medium tracking-wide text-[#F8F4E9]">
        Loose-leaf tea for every kind of cup.
      </div>

      {/* Ivory navigation row */}
      <div className="border-b border-[#261930]/20 bg-[#F8F4E9]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-6 sm:gap-8">
            <Link
              href="/"
              className="font-display text-xl font-extrabold leading-none tracking-tight text-[#261930] pt-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
            >
              Rè chá
            </Link>

            <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-7">
              <Link
                href="/#shop"
                className="text-sm font-medium text-[#261930] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
              >
                Shop
              </Link>
              <Link
                href="/#brew-guide"
                className="text-sm font-medium text-[#261930] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
              >
                Brew guide
              </Link>
              <Link
                href="/#our-approach"
                className="hidden text-sm font-medium text-[#261930] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930] sm:inline-block"
              >
                Our approach
              </Link>
            </nav>
          </div>

          <button
            type="button"
            onClick={(e) => openBag(e.currentTarget)}
            aria-label={`Open your tea selection (${totalCount} ${totalCount === 1 ? "item" : "items"})`}
            className="inline-flex items-center gap-2 border border-[#261930] bg-[#F8F4E9] px-3.5 py-2 text-sm font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
          >
            <span>Bag</span>
            <span
              className="inline-flex min-w-5 items-center justify-center bg-[#261930] px-1.5 py-0.5 text-xs font-bold leading-none text-[#BEDB69]"
              aria-hidden="true"
            >
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
