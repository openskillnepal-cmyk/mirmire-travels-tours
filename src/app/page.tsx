// TEMPORARY SHOWCASE PAGE — will be replaced in M2 with the real
// locale-aware home page. Kept here to visually verify M1 design tokens
// and shared components before content work begins.

import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const palette = [
  { name: "Brand Red", hex: "#B91C1C", bg: "bg-brand", fg: "text-white" },
  { name: "Deep Red", hex: "#7F1D1D", bg: "bg-brand-deep", fg: "text-cream" },
  { name: "Cream", hex: "#FAF7F2", bg: "bg-cream", fg: "text-slate" },
  { name: "White", hex: "#FFFFFF", bg: "bg-white", fg: "text-slate" },
  { name: "Slate", hex: "#1F2937", bg: "bg-slate", fg: "text-cream" },
  { name: "Gray", hex: "#6B7280", bg: "bg-gray", fg: "text-white" },
];

export default function ShowcasePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="hero-bg container-page py-16 sm:py-24">
          <p className="text-sm uppercase tracking-widest text-gold">
            Design Foundation Checkpoint · M1
          </p>
          <h1 className="mt-4 font-display text-4xl text-white sm:text-5xl lg:text-6xl">
            Mirmire Travels and Tours
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/95">
            This temporary page verifies the design tokens, typography, and
            shared components built in M1. It will be replaced in M2 with the
            real locale-aware home page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="md" className="bg-white text-brand hover:bg-cream hover:text-brand-deep">Primary action</Button>
            <Button size="md" variant="secondary" className="border-cream/80 text-cream hover:bg-white hover:text-brand hover:border-white">
              Secondary action
            </Button>
            <Button size="md" variant="ghost" className="text-cream decoration-gold hover:text-gold">
              Ghost action
            </Button>
          </div>
        </section>

        {/* Palette */}
        <section className="border-t border-black/10 bg-white">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">Brand palette</h2>
            <p className="mt-2 text-sm text-gray">
              Locked tokens from globals.css @theme
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {palette.map((c) => (
                <div
                  key={c.name}
                  className={
                    "flex aspect-square flex-col justify-between rounded-lg border border-black/10 p-4 " +
                    c.bg +
                    " " +
                    c.fg
                  }
                >
                  <span className="text-xs font-medium uppercase tracking-wide">
                    {c.name}
                  </span>
                  <span className="text-xs font-mono opacity-80">{c.hex}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section className="border-t border-black/10 bg-cream">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">Typography</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-gray">
                  Display · DM Serif Display
                </p>
                <p className="mt-3 font-display text-3xl text-brand">
                  Discover Eastern Nepal
                </p>
                <p className="mt-2 text-sm text-gray">
                  Reserved for headings only, not body text.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray">
                  Sans · Inter
                </p>
                <p className="mt-3 text-base text-slate">
                  The quick brown fox jumps over the lazy dog. 0123456789
                </p>
                <p className="mt-2 text-sm text-gray">
                  Body, buttons, forms — the working typeface.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-gray">
                  Nepali · Noto Sans Devanagari
                </p>
                <p className="mt-3 font-nepali text-base text-slate">
                  मिरमिरे ट्राभल्स एन्ड टुर्स — पूर्वी नेपालको यातायात र
                  पर्यटन साझेदार।
                </p>
                <p className="mt-2 text-sm text-gray">
                  Devanagari rendering check.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="border-t border-black/10 bg-white">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">Buttons</h2>
            <p className="mt-2 text-sm text-gray">
              3 variants × 3 sizes
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-widest text-gray">
                    <th className="pb-3 pr-6">Variant</th>
                    <th className="pb-3 px-3">sm</th>
                    <th className="pb-3 px-3">md</th>
                    <th className="pb-3 px-3">lg</th>
                  </tr>
                </thead>
                <tbody className="align-middle">
                  {(["primary", "secondary", "ghost", "accent"] as const).map((variant) => (
                    <tr key={variant}>
                      <td className="py-3 pr-6 font-medium text-slate">
                        {variant}
                      </td>
                      {(["sm", "md", "lg"] as const).map((size) => (
                        <td key={size} className="py-3 px-3">
                          <Button variant={variant} size={size}>
                            {variant} {size}
                          </Button>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="border-t border-black/10 bg-cream">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">Cards</h2>
            <p className="mt-2 text-sm text-gray">
              4 tone variants
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {(["surface", "raised", "inverse", "ghost"] as const).map((tone) => (
                <Card key={tone} tone={tone} className="p-6">
                  <p className="text-xs uppercase tracking-widest opacity-70">
                    tone
                  </p>
                  <p className="mt-2 font-display text-xl">{tone}</p>
                  <p className="mt-3 text-sm opacity-80">
                    Sample content inside a {tone} card.
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="border-t border-black/10 bg-white">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">Badges</h2>
            <p className="mt-2 text-sm text-gray">
              4 variants × 2 sizes
            </p>
            <div className="mt-8 space-y-6">
              {(["sm", "md"] as const).map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-3">
                  <span className="w-8 text-xs uppercase tracking-widest text-gray">
                    {size}
                  </span>
                  {(["gold", "navy", "ivory", "muted", "accent"] as const).map((variant) => (
                    <Badge key={variant} variant={variant} size={size}>
                      {variant}
                    </Badge>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image-Backed Cards */}
        <section className="border-t border-black/10 bg-cream">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-brand">
              Image-Backed Cards
            </h2>
            <p className="mt-2 text-sm text-gray">
              Pattern demo — combining next/image with Card, Badge and Button.
              All imagery is placeholder; real Mirmire photos replace these in
              production.
            </p>

            {/* Bus route cards */}
            <h3 className="mt-10 font-display text-lg text-brand">
              Bus routes
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  img: "/images/bus-1.jpg",
                  alt: "Sample bus imagery — placeholder",
                  title: "Kakarbhitta – Dharan",
                  desc: "Placeholder route description. Actual stops, fares and timings will be marked illustrative until verified by Mirmire.",
                },
                {
                  img: "/images/bus-2.jpg",
                  alt: "Sample bus imagery — placeholder",
                  title: "Dharan – Biratnagar",
                  desc: "Placeholder route description. Confirm intermediate stops and schedule with the client before publishing.",
                },
                {
                  img: "/images/bus-3.jpg",
                  alt: "Sample bus imagery — placeholder",
                  title: "Biratnagar – Kakarbhitta",
                  desc: "Placeholder route description. Sample data only — no live availability.",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  tone="raised"
                  interactive
                  className="flex flex-col"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <Badge
                      variant="navy"
                      size="sm"
                      className="absolute top-3 left-3"
                    >
                      Sample — not Mirmire fleet
                    </Badge>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-lg text-brand">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate/80 flex-1">
                      {item.desc}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="mt-4 self-start"
                    >
                      View route
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Destination cards */}
            <h3 className="mt-12 font-display text-lg text-brand">
              Destinations
            </h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  img: "/images/dest-1.jpg",
                  alt: "Sample destination imagery — placeholder",
                  title: "Eastern hills",
                  desc: "Placeholder destination description. Actual tour details to be confirmed with Mirmire before publication.",
                },
                {
                  img: "/images/dest-2.jpg",
                  alt: "Sample destination imagery — placeholder",
                  title: "Himalayan vistas",
                  desc: "Placeholder destination description. Illustrative only.",
                },
                {
                  img: "/images/dest-3.jpg",
                  alt: "Sample destination imagery — placeholder",
                  title: "Heritage towns",
                  desc: "Placeholder destination description. No claim of active Mirmire operation.",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  tone="raised"
                  interactive
                  className="flex flex-col"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.img}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <Badge
                      variant="navy"
                      size="sm"
                      className="absolute top-3 left-3"
                    >
                      Sample — illustrative
                    </Badge>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h4 className="font-display text-lg text-brand">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate/80 flex-1">
                      {item.desc}
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="mt-4 self-start"
                    >
                      View details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-black/10 bg-cream">
          <div className="container-page py-12">
            <p className="text-sm text-gray">
              <strong className="text-slate">Prototype note:</strong>{" "}
              This page is a temporary design checkpoint. It is not a page from
              the final 8-page structure and will be replaced during M2.
              No real business data or live functionality is presented here.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
