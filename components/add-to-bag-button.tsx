"use client";

import { useBag } from "./bag-provider";

interface AddToBagButtonProps {
  slug: string;
  productName: string;
  label?: string;
  variant?: "dark" | "outline";
  className?: string;
}

export function AddToBagButton({
  slug,
  productName,
  label = "Add to selection",
  variant = "dark",
  className = "",
}: AddToBagButtonProps) {
  const { addItem } = useBag();

  const styles =
    variant === "dark"
      ? "bg-[#261930] text-[#F8F4E9] hover:bg-[#392847]"
      : "border border-[#261930] bg-transparent text-[#261930] hover:bg-[#261930] hover:text-[#F8F4E9]";

  return (
    <button
      type="button"
      onClick={(event) =>
        addItem(slug, { openDrawer: true, opener: event.currentTarget })
      }
      aria-label={`Add ${productName} to your tea selection`}
      className={`inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930] ${styles} ${className}`}
    >
      {label}
    </button>
  );
}
