import { Check } from "lucide-react";
import { pricing } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title="Honest, upfront prices — no surprises"
          desc="Pay only for what you book. All charges shown before any work begins."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricing.map((p) => (
            <div
              key={p.title}
              className={`relative flex flex-col rounded-2xl border bg-card p-6 transition-all hover:-translate-y-1 ${
                p.highlight
                  ? "border-accent shadow-[var(--shadow-elegant)]"
                  : "border-border shadow-sm hover:shadow-[var(--shadow-card)]"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[image:var(--gradient-primary)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-card)]">
                  Most Booked
                </span>
              )}
              <h3 className="text-base font-bold tracking-tight text-foreground">{p.title}</h3>
              <p className="mt-3 text-4xl font-black tracking-tight text-foreground">
                {p.price}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <span className="text-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${
                  p.highlight
                    ? "bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-card)] hover:-translate-y-0.5"
                    : "border-2 border-primary/15 text-foreground hover:border-accent hover:text-accent"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Final charges depend on issue diagnosis and spare parts requirements.
        </p>
      </div>
    </section>
  );
}
