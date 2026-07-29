import { Quote, Star } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const testimonials = [
  {
    name: "Sarah Whitfield",
    role: "CMO, Aurelia Commerce",
    company: "United Kingdom",
    initials: "SW",
    rating: 5,
    quote:
      "SARS Technologies rebuilt our storefront and took conversion from 1.4% to 4.3% in a single quarter. The reporting is the clearest we have ever had.",
  },
  {
    name: "Daniel Rivera",
    role: "Founder, Northwind Analytics",
    company: "United States",
    initials: "DR",
    rating: 5,
    quote:
      "Their SEO team found technical debt three agencies had missed. Organic pipeline tripled and has stayed there for eighteen months.",
  },
  {
    name: "Priya Nair",
    role: "Head of Growth, Kestrel Retail",
    company: "India",
    initials: "PN",
    rating: 5,
    quote:
      "We scaled ad spend 4x without losing efficiency. Weekly experiment reviews made the difference — nothing runs on autopilot.",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Client stories"
          title="Trusted by teams who"
          accent="measure everything."
        />

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 90}>
              <figure className="lift flex h-full flex-col rounded-2xl hairline surface-ink p-7">
                <Quote className="size-8 text-crimson/50" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  “{t.quote}”
                </blockquote>
                <div
                  className="mt-6 flex gap-0.5"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} className="size-4 fill-crimson text-crimson" aria-hidden="true" />
                  ))}
                </div>
                <figcaption className="mt-5 flex min-w-0 items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-crimson to-crimson-glow font-display text-sm font-bold text-primary-foreground">
                    {t.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{t.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {t.role} · {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
