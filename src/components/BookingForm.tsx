import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, MessageCircle } from "lucide-react";
import { brands, services, site } from "@/config/site";
import { waHref } from "@/lib/links";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(60),
  mobile: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  location: z.string().trim().min(2, "Please enter your area").max(80),
  brand: z.string().min(1, "Select a brand"),
  issue: z.string().trim().min(5, "Briefly describe the issue").max(500),
});

type FormValues = z.infer<typeof schema>;

export function BookingForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormValues) => {
    const msg =
      `New Service Booking — ${site.name}\n\n` +
      `Name: ${data.name}\n` +
      `Mobile: ${data.mobile}\n` +
      `Location: ${data.location}\n` +
      `Brand: ${data.brand}\n` +
      `Issue: ${data.issue}`;
    window.open(waHref(msg), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp to confirm your booking…");
    reset();
  };

  return (
    <section id="book" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-elegant)] lg:grid-cols-5">
          <div className="bg-[image:var(--gradient-hero)] p-8 text-primary-foreground lg:col-span-2 lg:p-10">
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              Quick Booking
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Book a technician in 60 seconds
            </h2>
            <p className="mt-3 text-sm text-primary-foreground/85 sm:text-base">
              Fill the form and we'll instantly confirm your booking on WhatsApp. Prefer to talk? Call us directly.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-primary-foreground/90">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Inspection visit just ₹299</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-success" /> No hidden charges, written quote</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-success" /> Up to 90-day service warranty</li>
            </ul>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-8 lg:col-span-3 lg:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your Name" error={errors.name?.message}>
                <input {...register("name")} placeholder="Ravi Kumar" className={inputCls} />
              </Field>
              <Field label="Mobile Number" error={errors.mobile?.message}>
                <input {...register("mobile")} inputMode="numeric" placeholder="9876543210" className={inputCls} />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Location / Area" error={errors.location?.message}>
                <input {...register("location")} placeholder="Pudukkottai, Tuticorin" className={inputCls} />
              </Field>
              <Field label="Washing Machine Brand" error={errors.brand?.message}>
                <select {...register("brand")} className={inputCls} defaultValue="">
                  <option value="" disabled>Select brand</option>
                  {brands.map((b) => <option key={b.name} value={b.name}>{b.name}</option>)}
                  <option value="Other">Other</option>
                </select>
              </Field>
            </div>
            <Field label="Describe the issue" error={errors.issue?.message}>
              <textarea
                {...register("issue")}
                rows={3}
                placeholder="e.g. Front-load machine not spinning, makes loud noise…"
                className={`${inputCls} resize-none`}
                list="service-suggestions"
              />
              <datalist id="service-suggestions">
                {services.map((s) => <option key={s.title} value={s.title} />)}
              </datalist>
            </Field>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-card)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                Book Technician
              </button>
              <a
                href={waHref(`Hi ${site.name}, I'd like to book a washing machine service.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[oklch(0.66_0.17_148)]/30 bg-[oklch(0.66_0.17_148)]/10 px-6 py-3 text-sm font-semibold text-[oklch(0.42_0.13_148)] transition-colors hover:bg-[oklch(0.66_0.17_148)]/15"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Instead
              </a>
            </div>
            <p className="text-xs text-muted-foreground">By submitting, you agree to be contacted by {site.name} regarding your booking.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/25";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>}
    </label>
  );
}
