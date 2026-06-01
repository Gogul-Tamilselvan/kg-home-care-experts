import { Star, Quote } from "lucide-react";
import { testimonials } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  return (
    <section className="bg-[image:var(--gradient-soft)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved by 1,000+ families across Tuticorin"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="relative rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-[var(--shadow-card)]">
              <Quote aria-hidden className="absolute right-5 top-5 h-8 w-8 text-accent/15" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-amber-400 stroke-amber-400" : "stroke-muted-foreground/40"}`} />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground">"{t.text}"</p>
              <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-sm font-extrabold text-primary-foreground">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
