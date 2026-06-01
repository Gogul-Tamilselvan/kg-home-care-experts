import { Phone, MessageCircle, Calendar } from "lucide-react";
import { site } from "@/config/site";
import { telHref, waHref } from "@/lib/links";

export function FloatingActions() {
  return (
    <>
      {/* Desktop floating column */}
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col gap-3 sm:flex">
        <a
          href={waHref(`Hi ${site.name}, I'd like to book a washing machine service.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[oklch(0.66_0.17_148)] text-white shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-1"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
        <a
          href={telHref}
          aria-label="Call now"
          className="group flex h-14 w-14 items-center justify-center rounded-full bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-elegant)] transition-transform hover:-translate-y-1"
        >
          <Phone className="h-6 w-6" />
        </a>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 backdrop-blur sm:hidden">
        <div className="grid grid-cols-3 gap-1 p-2">
          <a href={telHref} className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-xs font-semibold text-foreground">
            <Phone className="h-5 w-5 text-accent" /> Call
          </a>
          <a
            href={waHref(`Hi ${site.name}, I'd like to book a washing machine service.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-0.5 rounded-xl py-2 text-xs font-semibold text-foreground"
          >
            <MessageCircle className="h-5 w-5 text-[oklch(0.55_0.17_148)]" /> WhatsApp
          </a>
          <a
            href="#book"
            className="flex flex-col items-center gap-0.5 rounded-xl bg-[image:var(--gradient-primary)] py-2 text-xs font-semibold text-primary-foreground"
          >
            <Calendar className="h-5 w-5" /> Book
          </a>
        </div>
      </div>
    </>
  );
}
