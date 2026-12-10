"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/products";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="divide-y divide-[#261930]/20 border-y border-[#261930]/20">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-trigger-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-extrabold tracking-tight text-[#261930] transition-colors hover:text-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930] sm:text-xl"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#261930] text-base font-bold leading-none"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-12 text-sm leading-relaxed text-[#261930]/85 sm:text-base"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
