import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { SectionHeading } from "./SectionHeading";

export function ServiceArea() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Service Area"
          title="Doorstep service across Tuticorin & Pudukkottai"
          desc="We cover residential areas, apartments and nearby villages — usually within 2 hours."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <h3 className="text-base font-bold text-foreground">Areas we cover</h3>
            <ul className="mt-4 space-y-2.5">
              {site.serviceAreas.map((a) => (
                <li key={a} className="flex items-center gap-2.5 text-sm text-foreground">
                  <MapPin className="h-4 w-4 text-accent" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              Not sure if we cover your locality? Call us — we usually do.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card lg:col-span-3">
            <iframe
              src={site.mapEmbed}
              title="KG Home Care service area map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[320px] w-full"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
