"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/cn";
import { navItems, type Locale } from "@/data/nav";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";

export type HeaderProps = {
  locale?: Locale;
  onLocaleChange?: (next: Locale) => void;
  className?: string;
};

export function Header({
  locale = "en",
  onLocaleChange,
  className,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-black/10 bg-ivory/90 backdrop-blur-md",
          className
        )}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2 font-display text-lg text-navy focus-visible:outline-none"
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
            <span className="tracking-wide">Mirmire</span>
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className={cn(
                  "rounded-sm px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:text-gold focus-visible:outline-none",
                  locale === "ne" && "font-nepali"
                )}
              >
                {item.label[locale]}
              </a>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher
              locale={locale}
              onLocaleChange={onLocaleChange}
              className="hidden sm:flex"
            />
            <Button
              href="/contact"
              size="sm"
              className="hidden md:inline-flex"
            >
              {locale === "ne" ? "पुछ्नुहोस्" : "Inquire"}
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy hover:bg-black/5 focus-visible:outline-none lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        locale={locale}
      />
    </>
  );
}
