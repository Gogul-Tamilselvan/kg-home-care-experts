import { WashingMachine, Phone, Mail, MapPin, Facebook, Instagram, Star } from "lucide-react";
import { site, brands, services } from "@/config/site";
import { telHref } from "@/lib/links";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground">
                <WashingMachine className="h-5 w-5" />
              </span>
              <span className="text-base font-extrabold tracking-tight text-foreground">{site.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.tagline}. Trusted by 1,000+ families for honest, fast and warrantied washing machine service.
            </p>
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-border bg-background p-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 stroke-amber-400" />)}
              </div>
              <span className="text-xs font-semibold text-foreground">4.9 on Google Reviews</span>
            </div>
          </div>

          <FooterCol title="Services">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}><a href="#services" className="hover:text-foreground">{s.title}</a></li>
            ))}
          </FooterCol>

          <FooterCol title="Brands">
            {brands.map((b) => (
              <li key={b.name}><a href="#brands" className="hover:text-foreground">{b.name}</a></li>
            ))}
          </FooterCol>

          <FooterCol title="Contact">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{site.address.line1}, {site.address.line2}, {site.address.city}</li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={telHref} className="hover:text-foreground">{site.phoneDisplay}</a></li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><a href={`mailto:${site.email}`} className="hover:text-foreground">{site.email}</a></li>
            <li className="mt-3 flex gap-3">
              <a href="#" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-accent hover:text-accent"><Instagram className="h-4 w-4" /></a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Built with care in Tuticorin, Tamil Nadu.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">{children}</ul>
    </div>
  );
}
