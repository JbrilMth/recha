"use client";

import type { ShelfFilter } from "@/lib/products";

const JUMPS: { label: string; filter: ShelfFilter; slug: string }[] = [
  { label: "Green tea", filter: "tea", slug: "jasmine-green" },
  { label: "Oolong", filter: "tea", slug: "roasted-oolong" },
  { label: "Herbal", filter: "herbal", slug: "ginger-lemongrass" },
];

export function HeroJumpBar() {
  function handleJump(filter: ShelfFilter, slug: string) {
    window.dispatchEvent(
      new CustomEvent("re-cha:shelf-jump", { detail: { filter, slug } })
    );
  }

  return (
    <nav
      aria-label="Quick tea jumps"
      className="border-y border-[#261930] bg-[#261930] text-[#F8F4E9]"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-center divide-x divide-[#F8F4E9]/20 px-4 sm:px-6 lg:px-10">
        {JUMPS.map((jump) => (
          <a
            key={jump.slug}
            href="#shop"
            onClick={() => handleJump(jump.filter, jump.slug)}
            className="flex-1 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#F8F4E9] transition-colors hover:bg-[#392847] hover:text-[#BEDB69] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#BEDB69] sm:flex-none sm:px-10"
          >
            {jump.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
