"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { navItems, type Locale } from "@/data/nav";

export type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  locale?: Locale;
  className?: string;
};

export function MobileNav({
  open,
  onClose,
  locale = "en",
  className,
}: MobileNavProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Escape key closes
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  // Focus first link when opened; lock body scroll
  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={cn("fixed inset-0 z-50 flex", className)}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Drawer */}
      <div className="relative ml-auto flex h-full w-80 max-w-full flex-col bg-ivory shadow-xl">
        <div className="flex items-center justify-end px-4 py-4 border-b border-black/10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 align-items-center justify-center rounded-md text-navy hover:bg-black/5 focus-visible:outline-none"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <li key={item.key}>
                <a
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block rounded-md px-3 py-3 text-base font-medium text-navy transition-colors hover:bg-black/5 focus-visible:outline-none",
                    locale === "ne" && "font-nepali"
                  )}
                >
                  {item.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
