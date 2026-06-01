import { brands } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Brands() {
  return (
    <section id="brands" className="bg-[image:var(--gradient-soft)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Brands We Service"
          title="Trained specialists for every major brand"
          desc="Authorised-grade repairs and genuine spares for the brands you trust at home."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((b) => (
            <div
              key={b.name}
              className="group relative flex aspect-[3/2] items-center justify-center overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent hover:shadow-[var(--shadow-glow)]"
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at center, ${b.color}22, transparent 70%)` }}
              />
              <span
                className="relative text-2xl font-black tracking-tight text-foreground transition-colors sm:text-3xl"
                style={{ ["--brand" as never]: b.color }}
              >
                <span className="transition-colors group-hover:text-[var(--brand)]">{b.name}</span>
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Also servicing Onida, Godrej, Panasonic, Voltas Beko and other major brands.
        </p>
      </div>
    </section>
  );
}
