import { navItems, type Locale } from "@/data/nav";
import { cn } from "@/lib/cn";

export type FooterProps = {
  locale?: Locale;
  className?: string;
};

const serviceLinks = [
  { key: "bus-services", href: "/bus-services", label: { en: "Bus Services", ne: "बस सेवा" } },
  { key: "vehicle-rental", href: "/vehicle-rental", label: { en: "Vehicle Rental", ne: "सवारी भाडा" } },
  { key: "tour-packages", href: "/tour-packages", label: { en: "Tour Packages", ne: "टुर प्याकेज" } },
  { key: "contact", href: "/contact", label: { en: "Contact", ne: "सम्पर्क" } },
];

// Copyright year computed at build time — avoids Next 16 strict-prerender
// rejection of new Date() inside the component body.
const COPYRIGHT_YEAR = new Date().getFullYear();

export function Footer({ locale = "en", className }: FooterProps) {
  const quickLinks = navItems.slice(0, 4);

  return (
    <footer
      className={cn("mt-16 border-t border-black/10 bg-brand-deep text-cream", className)}
    >
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 font-display text-lg">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
            <span className="tracking-wide">Mirmire</span>
          </div>
          <p
            className={cn(
              "mt-3 text-sm text-cream/80",
              locale === "ne" && "font-nepali"
            )}
          >
            {locale === "ne"
              ? "पूर्वी नेपालको यातायात र पर्यटन साझेदार।"
              : "Transportation and tourism partner for Eastern Nepal."}
          </p>
          <p className="mt-4 text-xs text-cream/60">
            {locale === "ne"
              ? "प्रोटोटाइप मात्र — बुकिङ सक्रिय छैन।"
              : "Prototype only — no live bookings."}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-cream">
            {locale === "ne" ? "द्रुत लिङ्कहरू" : "Quick Links"}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className={cn(
                    "text-cream/85 transition-colors hover:underline focus-visible:outline-none",
                    locale === "ne" && "font-nepali"
                  )}
                >
                  {item.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-cream">
            {locale === "ne" ? "सेवाहरू" : "Services"}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {serviceLinks.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className={cn(
                    "text-cream/85 transition-colors hover:underline focus-visible:outline-none",
                    locale === "ne" && "font-nepali"
                  )}
                >
                  {item.label[locale]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact placeholder */}
        <div>
          <h2 className="font-display text-sm uppercase tracking-wider text-cream">
            {locale === "ne" ? "सम्पर्क" : "Contact"}
          </h2>
          <ul
            className={cn(
              "mt-4 space-y-2 text-sm text-cream/85",
              locale === "ne" && "font-nepali"
            )}
          >
            <li>{locale === "ne" ? "फोन: " : "Phone: "}[pending verification]</li>
            <li>{locale === "ne" ? "इमेल: " : "Email: "}[pending verification]</li>
            <li>{locale === "ne" ? "ठेगाना: " : "Address: "}[pending verification]</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/20">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {COPYRIGHT_YEAR} Mirmire Travels and Tours. All rights reserved.</p>
          <p>{locale === "ne" ? "प्रोटोटाइप — सार्वजनिक प्रयोगको लागि होइन।" : "Prototype — not for public use."}</p>
        </div>
      </div>
    </footer>
  );
}
