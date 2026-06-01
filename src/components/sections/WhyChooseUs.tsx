import * as Icons from "lucide-react";
import { features } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Why KG Home Care"
          title="The local experts Tuticorin trusts"
          desc="Built on transparent pricing, genuine parts and same-day service across the region."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => {
            const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[f.icon] ?? Icons.Check;
            return (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-accent/40 hover:shadow-[var(--shadow-card)]">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold tracking-tight text-foreground">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
