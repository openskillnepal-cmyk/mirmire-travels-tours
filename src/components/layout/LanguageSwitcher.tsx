"use client";

import { cn } from "@/lib/cn";
import type { Locale } from "@/data/nav";

export type LanguageSwitcherProps = {
  locale?: Locale;
  onLocaleChange?: (next: Locale) => void;
  className?: string;
};

const labels: Record<Locale, string> = {
  en: "EN",
  ne: "नेपाली",
};

export function LanguageSwitcher({
  locale = "en",
  onLocaleChange,
  className,
}: LanguageSwitcherProps) {
  const options: Locale[] = ["en", "ne"];
  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className={cn("flex items-center gap-1", className)}
    >
      {options.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            lang={option === "ne" ? "ne" : "en"}
            aria-pressed={active}
            onClick={() => onLocaleChange?.(option)}
            className={cn(
              "px-2 py-1 text-sm font-medium transition-colors duration-200 rounded-sm",
              active
                ? "text-navy underline underline-offset-4 decoration-gold decoration-2"
                : "text-muted hover:text-navy",
              option === "ne" && "font-nepali"
            )}
          >
            {labels[option]}
          </button>
        );
      })}
    </div>
  );
}
