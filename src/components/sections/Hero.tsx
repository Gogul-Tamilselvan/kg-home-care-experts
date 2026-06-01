import { motion } from "framer-motion";
import { Phone, Calendar, ShieldCheck, Star, Clock } from "lucide-react";
import heroImg from "@/assets/hero-technician.jpg";
import { site } from "@/config/site";
import { telHref } from "@/lib/links";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute top-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute inset-0 bg-[image:var(--gradient-soft)]" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-12 pb-20 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:pt-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col justify-center"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            Available today in Tuticorin
          </span>

          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Expert <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">Washing Machine</span> Repair Service in Tuticorin
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Professional doorstep washing machine repair, installation, cleaning and maintenance services for all major brands — IFB, LG, Samsung, Bosch and Whirlpool.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-[image:var(--gradient-primary)] px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-0.5"
            >
              <Calendar className="h-4 w-4" />
              Book Service Now
            </a>
            <a
              href={telHref}
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary/15 bg-card px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-accent hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              Call Technician
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <div className="flex items-center gap-1.5 text-foreground">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              <span className="font-semibold">4.9</span>
              <span className="text-muted-foreground">· 1000+ customers</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-success" />
              <span className="font-medium text-foreground">90-day warranty</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="h-4 w-4 text-accent" />
              <span className="font-medium text-foreground">Same-day service</span>
            </div>
          </div>

          <p className="mt-5 text-xs text-muted-foreground">
            Serving {site.address.city}, {site.address.line2.split(" - ")[0]} & nearby areas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-border/60 shadow-[var(--shadow-elegant)]">
            <img
              src={heroImg}
              alt="KG Home Care technician repairing a front-load washing machine at a customer's home in Tuticorin"
              width={1536}
              height={1280}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/30 to-transparent" />
          </div>

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-success/15 text-success">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Repairs done</p>
                <p className="text-lg font-extrabold text-foreground">5,000+</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="absolute -top-4 -right-2 hidden rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Response</p>
                <p className="text-lg font-extrabold text-foreground">Under 2 hrs</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
