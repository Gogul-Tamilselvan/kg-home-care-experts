import { Clock, Wrench, PackageCheck, ShieldCheck, Home } from "lucide-react";

const items = [
  { icon: Clock, label: "Same Day Service" },
  { icon: Wrench, label: "Expert Technicians" },
  { icon: PackageCheck, label: "Genuine Spare Parts" },
  { icon: ShieldCheck, label: "Service Warranty" },
  { icon: Home, label: "Doorstep Support" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-4 px-4 py-5 sm:grid-cols-3 sm:px-6 lg:grid-cols-5">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center justify-center gap-2.5 text-center">
            <Icon className="h-5 w-5 text-accent" />
            <span className="text-sm font-semibold text-foreground">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
