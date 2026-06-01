import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { site } from "@/config/site";
import { telHref, waHref } from "@/lib/links";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="We're here to help — call, message or visit"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h3 className="text-xl font-bold tracking-tight text-foreground">{site.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Washing Machine Service Specialists</p>

            <div className="mt-6 space-y-5">
              <Row icon={MapPin} label="Address">
                {site.address.line1}<br />
                {site.address.line2}<br />
                {site.address.city}, {site.address.state}, {site.address.country}
              </Row>
              <Row icon={Phone} label="Phone">
                <a href={telHref} className="font-semibold text-foreground hover:text-accent">{site.phoneDisplay}</a>
              </Row>
              <Row icon={MessageCircle} label="WhatsApp">
                <a href={waHref()} target="_blank" rel="noopener noreferrer" className="font-semibold text-foreground hover:text-accent">{site.phoneDisplay}</a>
              </Row>
              <Row icon={Mail} label="Email">
                <a href={`mailto:${site.email}`} className="font-semibold text-foreground hover:text-accent">{site.email}</a>
              </Row>
              <Row icon={Clock} label="Working Hours">{site.hours}</Row>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={telHref} className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5">
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a href={waHref(`Hi ${site.name}, I'd like to enquire about a service.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-[oklch(0.66_0.17_148)]/30 bg-[oklch(0.66_0.17_148)]/10 px-5 py-2.5 text-sm font-semibold text-[oklch(0.42_0.13_148)]">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <iframe
              src={site.mapEmbed}
              title={`${site.name} location`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[400px] w-full"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm leading-relaxed text-foreground">{children}</div>
      </div>
    </div>
  );
}
