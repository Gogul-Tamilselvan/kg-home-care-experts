const stats = [
  { value: "5,000+", label: "Repairs Completed" },
  { value: "1,000+", label: "Happy Customers" },
  { value: "10+", label: "Years Experience" },
  { value: "24/7", label: "Customer Support" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-[image:var(--gradient-hero)] py-14 text-primary-foreground">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-4xl font-black tracking-tight sm:text-5xl">{s.value}</p>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-primary-foreground/80 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
