"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  filterProducts,
  type ShelfFilter,
} from "@/lib/products";
import { useBag } from "./bag-provider";

const FILTERS: { value: ShelfFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "tea", label: "Tea" },
  { value: "herbal", label: "Herbal" },
];

export function ProductShelf() {
  const [activeFilter, setActiveFilter] = useState<ShelfFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { addItem } = useBag();

  const visibleProducts = filterProducts(activeFilter);

  useEffect(() => {
    const handleJump = (event: Event) => {
      const customEvent = event as CustomEvent<{
        filter: ShelfFilter;
        slug?: string;
      }>;
      const nextFilter = customEvent.detail?.filter ?? "all";
      const targetSlug = customEvent.detail?.slug;
      setActiveFilter(nextFilter);

      const nextList = filterProducts(nextFilter);
      const idx = targetSlug
        ? Math.max(
            0,
            nextList.findIndex((item) => item.slug === targetSlug)
          )
        : 0;
      setActiveIndex(idx);

      window.requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const card = track.children[idx] as HTMLElement | undefined;
        if (card) {
          track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
        }
      });
    };

    window.addEventListener("re-cha:shelf-jump", handleJump);
    return () => window.removeEventListener("re-cha:shelf-jump", handleJump);
  }, []);

  function handleFilterChange(filter: ShelfFilter) {
    setActiveFilter(filter);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }

  function scrollByCard(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track || visibleProducts.length <= 1) return;
    const nextIdx = Math.max(
      0,
      Math.min(visibleProducts.length - 1, activeIndex + direction)
    );
    setActiveIndex(nextIdx);
    const card = track.children[nextIdx] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }
  }

  function handleTrackScroll() {
    const track = trackRef.current;
    if (!track || visibleProducts.length <= 1) return;
    const cards = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const dist = Math.abs(card.offsetLeft - track.scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closest = index;
      }
    });
    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  }

  return (
    <section
      id="shop"
      aria-labelledby="product-shelf-heading"
      className="scroll-mt-24 bg-[#F8F4E9] py-14 text-[#261930] lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section header + compact filter bar */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="product-shelf-heading"
              className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Pick your pour.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <div
              role="group"
              aria-label="Filter teas by type"
              className="inline-flex border border-[#261930]"
            >
              {FILTERS.map((filter) => {
                const isSelected = activeFilter === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleFilterChange(filter.value)}
                    className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930] ${
                      isSelected
                        ? "bg-[#261930] text-[#F8F4E9]"
                        : "bg-[#F8F4E9] text-[#261930] hover:bg-[#261930]/10"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {/* Mobile horizontal navigation controls */}
            {visibleProducts.length > 1 && (
              <div className="flex items-center gap-1.5 md:hidden">
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous product"
                  className="inline-flex h-9 items-center justify-center border border-[#261930] bg-[#F8F4E9] px-3 text-xs font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  disabled={activeIndex >= visibleProducts.length - 1}
                  aria-label="Next product"
                  className="inline-flex h-9 items-center justify-center border border-[#261930] bg-[#F8F4E9] px-3 text-xs font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Product tiles: horizontal snap strip on mobile, 2-col tablet, 4-col desktop */}
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-2 md:overflow-visible md:pb-0 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => {
            const isBox = product.packShape === "box";
            return (
              <article
                key={product.slug}
                id={`product-${product.slug}`}
                className="flex w-[82%] shrink-0 snap-start flex-col justify-between border border-[#261930]/15 p-5 sm:p-6 md:w-auto md:shrink"
                style={{ backgroundColor: product.tileBg }}
              >
                {/* Top: Name & one-line tasting note */}
                <div className="min-h-[4.5rem]">
                  <h3 className="font-display text-2xl font-extrabold leading-[1.08] tracking-tight text-[#261930]">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-[#261930]/85">
                    {product.tastingNote}
                  </p>
                </div>

                {/* Middle: Transparent packshot — pouches share height, sampler box sits naturally wider & lower */}
                <div className="my-6 flex h-[230px] w-full items-end justify-center sm:h-[250px]">
                  <div
                    className={
                      isBox
                        ? "relative h-[68%] w-[94%]"
                        : "relative h-full w-[78%]"
                    }
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 767px) 72vw, (max-width: 1023px) 42vw, 21vw"
                      className="object-contain object-bottom"
                    />
                  </div>
                </div>

                {/* Bottom: Product link and Add button */}
                <div className="flex items-center gap-2 pt-2">
                  <Link
                    href={`/teas/${product.slug}`}
                    className="inline-flex flex-1 items-center justify-center border border-[#261930] bg-transparent px-3 py-2.5 text-center text-xs font-bold uppercase tracking-[0.08em] text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                  >
                    View details
                  </Link>
                  <button
                    type="button"
                    onClick={(event) =>
                      addItem(product.slug, {
                        openDrawer: true,
                        opener: event.currentTarget,
                      })
                    }
                    aria-label={`Add ${product.name} to your tea selection`}
                    className="inline-flex flex-1 items-center justify-center bg-[#261930] px-3 py-2.5 text-center text-xs font-bold uppercase tracking-[0.08em] text-[#F8F4E9] transition-colors hover:bg-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                  >
                    Add
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
