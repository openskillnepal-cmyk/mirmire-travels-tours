import type { Route } from "next";

export type NavItem = {
  key: string;
  href: Route;
  label: {
    en: string;
    ne: string;
  };
};

/**
 * Primary navigation — one entry per public page.
 * In M1 (pre-locale), hrefs point at /{page} and the /→/en redirect will
 * route users to the real page in M2. Labels carry both languages already
 * so the LanguageSwitcher shows something meaningful in M1.4.
 */
export const navItems: NavItem[] = [
  { key: "home", href: "/", label: { en: "Home", ne: "गृहपृष्ठ" } },
  { key: "about", href: "/about", label: { en: "About", ne: "हाम्रोबारे" } },
  {
    key: "bus-services",
    href: "/bus-services",
    label: { en: "Bus Services", ne: "बस सेवा" },
  },
  {
    key: "vehicle-rental",
    href: "/vehicle-rental",
    label: { en: "Vehicle Rental", ne: "सवारी भाडा" },
  },
  {
    key: "tour-packages",
    href: "/tour-packages",
    label: { en: "Tour Packages", ne: "टुर प्याकेज" },
  },
  {
    key: "destinations",
    href: "/destinations",
    label: { en: "Destinations", ne: "गन्तव्यहरू" },
  },
  { key: "gallery", href: "/gallery", label: { en: "Gallery", ne: "ग्यालरी" } },
  {
    key: "contact",
    href: "/contact",
    label: { en: "Contact", ne: "सम्पर्क" },
  },
];

export type Locale = "en" | "ne";
