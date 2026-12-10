"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { BREW_STEPS } from "@/lib/products";

export function BrewGallery() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function scrollStep(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const nextIdx = Math.max(
      0,
      Math.min(BREW_STEPS.length - 1, activeIndex + direction)
    );
    setActiveIndex(nextIdx);
    const panel = track.children[nextIdx] as HTMLElement | undefined;
    if (panel) {
      track.scrollTo({ left: panel.offsetLeft, behavior: "smooth" });
    }
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const panels = Array.from(track.children) as HTMLElement[];
    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    panels.forEach((panel, index) => {
      const dist = Math.abs(panel.offsetLeft - track.scrollLeft);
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
      id="brew-guide"
      aria-labelledby="brew-guide-heading"
      className="scroll-mt-24 border-t border-[#261930]/15 bg-[#F8F4E9] py-14 text-[#261930] lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/70">
              Brew guide
            </p>
            <h2
              id="brew-guide-heading"
              className="mt-1.5 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Scoop. Steep. Sip.
            </h2>
          </div>

          {/* Only render navigation where there is horizontal overflow (mobile) */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => scrollStep(-1)}
              disabled={activeIndex === 0}
              aria-label="Previous brew step"
              className="inline-flex h-9 items-center justify-center border border-[#261930] bg-[#F8F4E9] px-3 text-xs font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => scrollStep(1)}
              disabled={activeIndex >= BREW_STEPS.length - 1}
              aria-label="Next brew step"
              className="inline-flex h-9 items-center justify-center border border-[#261930] bg-[#F8F4E9] px-3 text-xs font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
            >
              Next
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0"
        >
          {BREW_STEPS.map((item) => (
            <figure
              key={item.step}
              className="w-[78%] shrink-0 snap-start md:w-auto md:shrink"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#261930]/15 bg-[#EFE9DA]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 767px) 78vw, 31vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="mt-3.5 border-t border-[#261930] pt-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-xs font-extrabold tracking-[0.14em] text-[#261930]/65">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#261930]/80">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
