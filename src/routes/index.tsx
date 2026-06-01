import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { BookingForm } from "@/components/BookingForm";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Brands } from "@/components/sections/Brands";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Testimonials } from "@/components/sections/Testimonials";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { site } from "@/config/site";

const title = "KG Home Care — Washing Machine Repair Service in Tuticorin";
const description =
  "Expert washing machine repair, installation, cleaning and maintenance in Tuticorin & Pudukkottai. Same-day doorstep service for IFB, LG, Samsung, Bosch & Whirlpool.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: site.name,
          image: "/og.jpg",
          telephone: site.phone,
          email: site.email,
          priceRange: "₹₹",
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address.line1,
            addressLocality: site.address.city,
            postalCode: "628103",
            addressRegion: site.address.state,
            addressCountry: "IN",
          },
          areaServed: site.serviceAreas,
          openingHours: "Mo-Su 08:00-21:00",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "1000",
          },
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20 sm:pb-0">
        <Hero />
        <TrustStrip />
        <BookingForm />
        <Stats />
        <Services />
        <Brands />
        <WhyChooseUs />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <ServiceArea />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <Toaster position="top-center" richColors />
    </div>
  );
}
