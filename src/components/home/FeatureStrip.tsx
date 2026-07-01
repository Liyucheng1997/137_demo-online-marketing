import { Globe2, RefreshCcw, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const features = [
  {
    icon: Truck,
    title: "Worldwide Delivery",
    desc: "Shipping to over 40 countries in 3-7 business days.",
  },
  {
    icon: RefreshCcw,
    title: "30-Day Returns",
    desc: "Free returns and exchanges, no questions asked.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "Encrypted payments with all major providers.",
  },
  {
    icon: Globe2,
    title: "Responsibly Made",
    desc: "Certified mills and fair-wage manufacturing partners.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-y border-line bg-cream">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-16 md:grid-cols-4 md:px-10">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.06} className="flex flex-col items-start gap-4">
            <f.icon size={26} strokeWidth={1.3} className="text-clay-dark" />
            <div>
              <p className="font-display text-lg">{f.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                {f.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
