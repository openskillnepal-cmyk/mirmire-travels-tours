// TEMPORARY SHOWCASE PAGE — will be replaced in M2 with the real
// locale-aware home page. Kept here to visually verify M1 design tokens
// and shared components before content work begins.

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const palette = [
  { name: "Navy", hex: "#142B3A", bg: "bg-navy", fg: "text-ivory" },
  { name: "Gold", hex: "#B58B50", bg: "bg-gold", fg: "text-navy" },
  { name: "Ivory", hex: "#F5F3EE", bg: "bg-ivory", fg: "text-charcoal" },
  { name: "White", hex: "#FFFFFF", bg: "bg-white", fg: "text-charcoal" },
  { name: "Charcoal", hex: "#263746", bg: "bg-charcoal", fg: "text-ivory" },
  { name: "Muted", hex: "#64727B", bg: "bg-muted", fg: "text-white" },
];

export default function ShowcasePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="container-page py-16 sm:py-24">
          <p className="text-sm uppercase tracking-widest text-gold">
            Design Foundation Checkpoint · M1
          </p>
          <h1 className="mt-4 font-display text-4xl text-navy sm:text-5xl lg:text-6xl">
            Mirmire Travels and Tours
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-charcoal/80">
            This temporary page verifies the design tokens, typography, and
            shared components built in M1. It will be replaced in M2 with the
            real locale-aware home page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="md">Primary action</Button>
            <Button size="md" variant="secondary">
              Secondary action
            </Button>
            <Button size="md" variant="ghost">
              Ghost action
            </Button>
          </div>
        </section>

        {/* Palette */}
        <section className="border-t border-black/10 bg-white">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-navy">Brand palette</h2>
            <p className="mt-2 text-sm text-muted">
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
        <section className="border-t border-black/10 bg-ivory">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-navy">Typography</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Display · DM Serif Display
                </p>
                <p className="mt-3 font-display text-3xl text-navy">
                  Discover Eastern Nepal
                </p>
                <p className="mt-2 text-sm text-muted">
                  Reserved for headings only, not body text.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Sans · Inter
                </p>
                <p className="mt-3 text-base text-charcoal">
                  The quick brown fox jumps over the lazy dog. 0123456789
                </p>
                <p className="mt-2 text-sm text-muted">
                  Body, buttons, forms — the working typeface.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Nepali · Noto Sans Devanagari
                </p>
                <p className="mt-3 font-nepali text-base text-charcoal">
                  मिरमिरे ट्राभल्स एन्ड टुर्स — पूर्वी नेपालको यातायात र
                  पर्यटन साझेदार।
                </p>
                <p className="mt-2 text-sm text-muted">
                  Devanagari rendering check.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="border-t border-black/10 bg-white">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-navy">Buttons</h2>
            <p className="mt-2 text-sm text-muted">
              3 variants × 3 sizes
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-widest text-muted">
                    <th className="pb-3 pr-6">Variant</th>
                    <th className="pb-3 px-3">sm</th>
                    <th className="pb-3 px-3">md</th>
                    <th className="pb-3 px-3">lg</th>
                  </tr>
                </thead>
                <tbody className="align-middle">
                  {(["primary", "secondary", "ghost"] as const).map((variant) => (
                    <tr key={variant}>
                      <td className="py-3 pr-6 font-medium text-charcoal">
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
        <section className="border-t border-black/10 bg-ivory">
          <div className="container-page py-16">
            <h2 className="font-display text-2xl text-navy">Cards</h2>
            <p className="mt-2 text-sm text-muted">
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
            <h2 className="font-display text-2xl text-navy">Badges</h2>
            <p className="mt-2 text-sm text-muted">
              4 variants × 2 sizes
            </p>
            <div className="mt-8 space-y-6">
              {(["sm", "md"] as const).map((size) => (
                <div key={size} className="flex flex-wrap items-center gap-3">
                  <span className="w-8 text-xs uppercase tracking-widest text-muted">
                    {size}
                  </span>
                  {(["gold", "navy", "ivory", "muted"] as const).map((variant) => (
                    <Badge key={variant} variant={variant} size={size}>
                      {variant}
                    </Badge>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-black/10 bg-ivory">
          <div className="container-page py-12">
            <p className="text-sm text-muted">
              <strong className="text-charcoal">Prototype note:</strong>{" "}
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
