"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/lib/products";
import { useBag } from "./bag-provider";
import { SteamMark } from "./steam-mark";

export function BagDrawer() {
  const { isOpen } = useBag();
  if (!isOpen) return null;
  return <BagDrawerPanel />;
}

function BagDrawerPanel() {
  const {
    items,
    totalCount,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useBag();
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeBag();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeBag]);

  const resolvedItems = items
    .map((line) => {
      const product = getProductBySlug(line.slug);
      return product ? { ...line, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  async function handleCopySelection() {
    const lines = resolvedItems.map(
      ({ product, quantity }) =>
        `- ${product.name} (${product.styleLabel}) x ${quantity}`
    );
    const payload = `Rè chá — Your tea selection\n${lines.join("\n")}`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedState("copied");
    } catch {
      setCopiedState("error");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#261930]/60"
        aria-hidden="true"
        onClick={closeBag}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-drawer-title"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-[#261930] bg-[#F8F4E9] text-[#261930]"
      >
        <div className="flex items-center justify-between border-b border-[#261930]/20 px-6 py-5">
          <div>
            <h2
              id="bag-drawer-title"
              className="font-display text-xl font-extrabold tracking-tight"
            >
              Your tea selection
            </h2>
            <p className="mt-0.5 text-sm text-[#261930]/75">
              {totalCount === 0
                ? "No blends saved yet."
                : `${totalCount} ${totalCount === 1 ? "item" : "items"} in your selection`}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeBag}
            aria-label="Close tea selection"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#261930] bg-[#F8F4E9] text-sm font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {resolvedItems.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center border border-[#261930]/15 bg-[#F3EDE0] p-6">
              <SteamMark className="mb-4 h-7 w-7 text-[#261930]" />
              <p className="font-display text-lg font-extrabold">
                Your selection is empty.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#261930]/80">
                Add loose-leaf pouches or the Discovery Set as you browse. Your
                list stays saved in this browser.
              </p>
              <button
                type="button"
                onClick={closeBag}
                className="mt-6 inline-flex items-center justify-center bg-[#261930] px-5 py-3 text-sm font-bold text-[#F8F4E9] transition-colors hover:bg-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
              >
                Keep browsing
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#261930]/15" aria-label="Selected teas">
              {resolvedItems.map(({ product, quantity }) => (
                <li key={product.slug} className="flex gap-4 py-5 first:pt-0">
                  <div
                    className="relative flex h-24 w-20 shrink-0 items-center justify-center border border-[#261930]/10 p-2"
                    style={{ backgroundColor: product.tileBg }}
                  >
                    <Image
                      src={product.image}
                      alt={product.imageAlt}
                      fill
                      sizes="80px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/teas/${product.slug}`}
                          onClick={closeBag}
                          className="font-display text-base font-extrabold leading-tight hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(product.slug)}
                          className="text-xs font-medium underline underline-offset-4 text-[#261930]/75 hover:text-[#261930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#261930]/75">
                        {product.tastingNote}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-xs font-medium uppercase tracking-wider text-[#261930]/70">
                        Qty
                      </span>
                      <div className="inline-flex items-center border border-[#261930]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-sm font-bold hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#261930]"
                        >
                          −
                        </button>
                        <span
                          className="flex h-8 min-w-8 items-center justify-center px-2 text-sm font-bold"
                          aria-live="polite"
                        >
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity + 1)
                          }
                          aria-label={`Increase quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-sm font-bold hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#261930]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {resolvedItems.length > 0 && (
          <div className="border-t border-[#261930]/20 bg-[#F3EDE0] px-6 py-5">
            <p className="text-xs leading-relaxed text-[#261930]/80">
              Preview storefront mode — pricing and checkout will appear once
              commerce settings are connected.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleCopySelection}
                className="inline-flex w-full items-center justify-center bg-[#261930] px-5 py-3 text-sm font-bold text-[#F8F4E9] transition-colors hover:bg-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
              >
                {copiedState === "copied"
                  ? "Selection copied"
                  : copiedState === "error"
                    ? "Copy unavailable in this browser"
                    : "Copy selection"}
              </button>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={closeBag}
                  className="inline-flex flex-1 items-center justify-center border border-[#261930] bg-[#F8F4E9] px-4 py-2.5 text-sm font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                >
                  Keep browsing
                </button>
                <button
                  type="button"
                  onClick={clearBag}
                  className="px-2 py-2 text-xs font-medium underline underline-offset-4 text-[#261930]/75 hover:text-[#261930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                >
                  Clear all
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
