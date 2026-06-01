import { steps } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function HowItWorks() {
  return (
    <section id="how" className="bg-[image:var(--gradient-soft)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="How It Works" title="Booking to warranty — in 6 simple steps" />

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-[image:var(--gradient-primary)] text-sm font-extrabold text-primary-foreground shadow-[var(--shadow-card)]">
                {i + 1}
              </div>
              <h3 className="mt-2 text-base font-bold tracking-tight text-foreground">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
