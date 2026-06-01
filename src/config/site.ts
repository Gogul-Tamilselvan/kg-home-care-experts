// Update these values with your real contact details — they propagate site-wide.
export const site = {
  name: "KG Home Care",
  tagline: "Tuticorin's Trusted Washing Machine Service Experts",
  phone: "+91 90000 00000",
  phoneDisplay: "+91 90000 00000",
  whatsapp: "919000000000", // digits only, with country code, no +
  email: "contact@kghomecare.in",
  hours: "Mon – Sun, 8:00 AM – 9:00 PM",
  address: {
    line1: "7/1, Kovil Street",
    line2: "Pudukkottai - 628103",
    city: "Tuticorin",
    state: "Tamil Nadu",
    country: "India",
  },
  mapEmbed:
    "https://www.google.com/maps?q=Pudukkottai,Tuticorin,Tamil+Nadu,India&output=embed",
  serviceAreas: [
    "Tuticorin",
    "Pudukkottai",
    "Ettayapuram",
    "Kovilpatti",
    "Srivaikuntam",
    "Tiruchendur",
    "Surrounding villages",
  ],
};

export const brands = [
  { name: "IFB", color: "oklch(0.45 0.17 28)" },
  { name: "LG", color: "oklch(0.5 0.2 12)" },
  { name: "Samsung", color: "oklch(0.4 0.18 258)" },
  { name: "Bosch", color: "oklch(0.55 0.17 152)" },
  { name: "Whirlpool", color: "oklch(0.45 0.2 252)" },
];

export const services = [
  { icon: "Wrench", title: "Washing Machine Repair", desc: "Expert diagnosis and repair for all faults in front-load and top-load machines." },
  { icon: "PackagePlus", title: "Installation Service", desc: "Safe, professional installation with water, drain and electrical setup." },
  { icon: "Droplets", title: "Drum Cleaning", desc: "Deep drum cleaning that removes mould, odour and detergent residue." },
  { icon: "ShieldAlert", title: "Water Leakage Repair", desc: "Pinpoint and fix inlet, drain and tub leaks before they damage your floor." },
  { icon: "CircuitBoard", title: "PCB Board Repair", desc: "Component-level PCB repair and replacement by certified technicians." },
  { icon: "Cog", title: "Motor Repair", desc: "Repair or replace noisy, weak or non-spinning washing machine motors." },
  { icon: "Lock", title: "Door Lock Repair", desc: "Fix stuck doors and faulty interlock switches on front-load machines." },
  { icon: "RotateCw", title: "Spin Problem Repair", desc: "Fix machines that don't spin, vibrate excessively or stop mid-cycle." },
  { icon: "CalendarCheck", title: "Annual Maintenance", desc: "Yearly service plan with priority visits and discounted spares." },
  { icon: "Sparkles", title: "Deep Cleaning Service", desc: "Full appliance deep clean — drum, gasket, filter and detergent tray." },
];

export const features = [
  { icon: "BadgeCheck", title: "Expert Technicians", desc: "Trained on IFB, LG, Samsung, Bosch and Whirlpool machines." },
  { icon: "PackageCheck", title: "Genuine Spare Parts", desc: "Original brand spares with proper bills and warranty." },
  { icon: "IndianRupee", title: "Affordable Pricing", desc: "Honest, upfront quotes — no hidden charges." },
  { icon: "Zap", title: "Fast Service", desc: "Same-day visits across Tuticorin and Pudukkottai." },
  { icon: "Home", title: "Doorstep Support", desc: "Complete service at your home — no need to move the machine." },
  { icon: "ShieldCheck", title: "Service Warranty", desc: "Up to 90 days warranty on repairs and spare parts." },
  { icon: "Receipt", title: "Transparent Pricing", desc: "Diagnosis charges shown before any work begins." },
  { icon: "Smile", title: "Customer Satisfaction", desc: "1000+ happy customers and a 4.9★ average rating." },
];

export const steps = [
  { title: "Book Service", desc: "Call, WhatsApp or fill the form." },
  { title: "Technician Assigned", desc: "Nearest expert gets your job." },
  { title: "Home Inspection", desc: "Diagnosis with transparent quote." },
  { title: "Repair & Testing", desc: "Genuine spares, full test cycle." },
  { title: "Successful Completion", desc: "Machine handed over, area cleaned." },
  { title: "Warranty Support", desc: "Free follow-up under warranty." },
];

export const pricing = [
  { title: "Inspection Visit", price: "₹299", desc: "On-site diagnosis by an expert technician." , features: ["Doorstep visit", "Full diagnosis", "Written quote"] },
  { title: "Installation Service", price: "₹499", desc: "Safe installation for new or relocated machines.", features: ["Inlet & drain setup", "Level & test cycle", "Usage guidance"], highlight: true },
  { title: "Deep Cleaning", price: "₹999", desc: "Complete deep clean of drum, gasket and trays.", features: ["Drum decontamination", "Gasket & filter clean", "Detergent tray service"] },
  { title: "Annual Maintenance", price: "₹2,499", desc: "12-month protection plan with priority service.", features: ["2 service visits", "Priority bookings", "10% off on spares"] },
];

export const testimonials = [
  { name: "Ravi Kumar", location: "Tuticorin", rating: 5, text: "Booked at 10am, technician came by 1pm. Fixed my IFB front-load same day with a genuine part. Very professional." },
  { name: "Priya Selvam", location: "Pudukkottai", rating: 5, text: "My Samsung machine was leaking water. KG Home Care found the issue in minutes and charged a very fair price." },
  { name: "Murugan S.", location: "Kovilpatti", rating: 5, text: "Took the AMC plan last year — best decision. They come on time and the machine runs like new." },
  { name: "Lakshmi R.", location: "Tuticorin", rating: 4, text: "Honest pricing and the technician explained everything. Will definitely call them again for installation." },
  { name: "Arun Vetrivel", location: "Tiruchendur", rating: 5, text: "Drum cleaning was excellent — no more smell from the washer. Polite team and on-time service." },
  { name: "Suresh M.", location: "Ettayapuram", rating: 5, text: "PCB of my LG machine was repaired in one visit. Saved me thousands on a replacement. Highly recommend." },
];

export const faqs = [
  { q: "Do you provide same-day service?", a: "Yes. For bookings placed before 4 PM in Tuticorin or Pudukkottai, we usually dispatch a technician the same day. Evening bookings are scheduled for the next morning." },
  { q: "Which washing machine brands do you repair?", a: "We are specialists in IFB, LG, Samsung, Bosch and Whirlpool — front-load, top-load and semi-automatic models. We also service most other major brands." },
  { q: "Do you use genuine spare parts?", a: "Yes. We use original brand spares wherever available and provide a proper bill. Compatible OEM-grade parts are used only with your prior approval." },
  { q: "Do you offer service warranty?", a: "All repairs come with up to 90 days warranty on the work performed, and spare parts carry the manufacturer's warranty." },
  { q: "How much do repairs cost?", a: "An inspection visit is ₹299 which includes full diagnosis and a written quote. You only pay for repair after approving the estimate — no hidden charges." },
];
