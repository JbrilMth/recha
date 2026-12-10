"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProductBySlug } from "@/lib/products";

export interface BagLineItem {
  slug: string;
  quantity: number;
}

interface BagContextValue {
  items: BagLineItem[];
  totalCount: number;
  isOpen: boolean;
  openBag: (opener?: HTMLElement | null) => void;
  closeBag: () => void;
  addItem: (
    slug: string,
    options?: { openDrawer?: boolean; opener?: HTMLElement | null }
  ) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearBag: () => void;
}

const STORAGE_KEY = "re-cha-tea-selection-v1";
const EMPTY_SNAPSHOT = "[]";

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribeBagStore(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getClientSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

function parseStoredItems(raw: string): BagLineItem[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is BagLineItem =>
        typeof entry === "object" &&
        entry !== null &&
        typeof entry.slug === "string" &&
        typeof entry.quantity === "number" &&
        Number.isInteger(entry.quantity) &&
        entry.quantity > 0 &&
        Boolean(getProductBySlug(entry.slug))
    );
  } catch {
    return [];
  }
}

function writeStoredItems(next: BagLineItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode errors
  }
  notifyListeners();
}

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: ReactNode }) {
  const rawSnapshot = useSyncExternalStore(
    subscribeBagStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const items = useMemo(() => parseStoredItems(rawSnapshot), [rawSnapshot]);

  const [isOpen, setIsOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  const openBag = useCallback((opener?: HTMLElement | null) => {
    if (opener) {
      openerRef.current = opener;
    } else if (document.activeElement instanceof HTMLElement) {
      openerRef.current = document.activeElement;
    }
    setIsOpen(true);
  }, []);

  const closeBag = useCallback(() => {
    setIsOpen(false);
    const target = openerRef.current;
    openerRef.current = null;
    if (target && target.isConnected) {
      window.requestAnimationFrame(() => {
        target.focus();
      });
    }
  }, []);

  const addItem = useCallback(
    (
      slug: string,
      options?: { openDrawer?: boolean; opener?: HTMLElement | null }
    ) => {
      if (!getProductBySlug(slug)) return;
      const current = parseStoredItems(getClientSnapshot());
      const existing = current.find((item) => item.slug === slug);
      const next = existing
        ? current.map((item) =>
            item.slug === slug
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...current, { slug, quantity: 1 }];
      writeStoredItems(next);
      if (options?.openDrawer !== false) {
        openBag(options?.opener);
      }
    },
    [openBag]
  );

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const current = parseStoredItems(getClientSnapshot());
    const next =
      quantity <= 0
        ? current.filter((item) => item.slug !== slug)
        : current.map((item) =>
            item.slug === slug ? { ...item, quantity } : item
          );
    writeStoredItems(next);
  }, []);

  const removeItem = useCallback((slug: string) => {
    const current = parseStoredItems(getClientSnapshot());
    writeStoredItems(current.filter((item) => item.slug !== slug));
  }, []);

  const clearBag = useCallback(() => {
    writeStoredItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo<BagContextValue>(
    () => ({
      items,
      totalCount,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      totalCount,
      isOpen,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) {
    throw new Error("useBag must be used within a BagProvider");
  }
  return ctx;
}
