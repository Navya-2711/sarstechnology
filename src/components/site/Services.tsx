import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal, SectionHeading } from "./Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-crimson/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Services engineered for"
          accent="compounding returns."
          description="Five disciplines, one integrated team. Take one service or the whole growth stack."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 80} className="group">
              <article className="lift relative flex h-full flex-col overflow-hidden rounded-2xl hairline bg-surface/60">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="block overflow-hidden"
                  aria-label={`${s.title} details`}
                >
                  <img
                    src={s.image}
                    alt={`${s.title} at SARS Technologies`}
                    loading="lazy"
                    width={1024}
                    height={700}
                    className="aspect-16/10 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="relative flex flex-1 flex-col p-7">
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-crimson/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-crimson to-crimson-glow text-primary-foreground">
                    <s.icon className="size-5.5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">
                    <Link to="/services/$slug" params={{ slug: s.slug }} className="transition-colors hover:text-crimson">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  <ul className="mt-5 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full hairline bg-surface-2/70 px-5 py-2.5 text-sm font-semibold text-crimson transition-all duration-300 hover:border-crimson/50 hover:bg-crimson hover:text-primary-foreground"
                  >
                    Learn More
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal as="li" delay={400}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-linear-to-br from-crimson to-crimson-glow p-7 text-primary-foreground">
              <div>
                <h3 className="text-xl font-bold">Not sure where to start?</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-90">
                  Book a 30-minute strategy call. We will audit your funnel and send a prioritised
                  action plan — free, no obligation.
                </p>
              </div>
              <Link
                to="/"
                hash="contact"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
              >
                Book a strategy call
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
