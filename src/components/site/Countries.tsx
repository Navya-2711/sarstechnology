import { Link } from "@tanstack/react-router";
import { Reveal, SectionHeading } from "./Reveal";
import { countries } from "@/data/countries";
import { ArrowUpRight } from "lucide-react";

export function Countries() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Global reach"
          title="Countries we"
          accent="proudly serve."
          description="Local market fluency with a single senior team and time-zone aligned support."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {countries.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={i * 80}>
              <Link
                to="/countries/$country"
                params={{ country: c.slug }}
                className="lift group block h-full"
              >
                <div className="relative h-64 overflow-hidden rounded-2xl hairline bg-surface/50">
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <img
                      src={c.flag}
                      alt={`${c.name} flag`}
                      className="mb-3 h-12 w-16 rounded-md object-cover shadow-lg"
                    />
                    <h3 className="text-xl font-bold text-primary-foreground">{c.name}</h3>
                    <p className="mt-2 text-sm text-primary-foreground/80">{c.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-crimson">
                      <span>Explore Services</span>
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
