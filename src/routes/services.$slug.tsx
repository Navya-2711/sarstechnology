import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/Contact";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getService, services } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { title: service.title, description: service.description };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} — SARS Technologies`
      : "Service — SARS Technologies";
    const description =
      loaderData?.description ??
      "Digital marketing and web development services by SARS Technologies.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const service = getService(slug)!;
  const others = services.filter((s) => s.slug !== slug);

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <Nav />
      <main>
        {/* Hero banner */}
        <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden">
          <img
            src={service.image}
            alt={`${service.title} services by SARS Technologies`}
            width={1024}
            height={700}
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 to-background/50" />
          <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                <service.icon className="size-3.5" aria-hidden="true" />
                Service
              </span>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  hash="contact"
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:glow-ring hover:brightness-110"
                >
                  Get Free Consultation
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/"
                  hash="services"
                  className="inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-crimson/50 hover:text-crimson"
                >
                  All services
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Intro + benefits */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <Reveal>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                An overview of our{" "}
                <span className="text-crimson">{service.short}</span> practice
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">{service.intro}</p>
            </Reveal>
            <Reveal delay={120}>
              <div className="rounded-2xl hairline surface-ink p-7">
                <h3 className="text-lg font-bold">Benefits you can measure</h3>
                <ul className="mt-5 space-y-4">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-crimson/15 text-crimson">
                        <Check className="size-3" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Key features */}
        <section className="py-4 sm:py-8">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Key features"
              title="What is included in"
              accent="every engagement."
            />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {service.features.map((f, i) => (
                <Reveal as="li" key={f.title} delay={i * 80}>
                  <div className="lift h-full rounded-2xl hairline bg-surface/60 p-7">
                    <h3 className="text-lg font-bold">{f.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Our process"
              title="From first conversation to"
              accent="measurable delivery."
            />
            <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {service.process.map((p, i) => (
                <Reveal as="li" key={p.step} delay={i * 90}>
                  <div className="lift h-full rounded-2xl hairline surface-ink p-7">
                    <span className="font-display text-3xl font-extrabold text-crimson">{p.step}</span>
                    <h3 className="mt-4 text-base font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Industries */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Industries served" title="Sector experience that" accent="shortens the ramp." />
            <ul className="mt-10 flex flex-wrap justify-center gap-3">
              {service.industries.map((ind, i) => (
                <Reveal as="li" key={ind} delay={i * 50}>
                  <span className="inline-flex rounded-full hairline bg-surface/60 px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:border-crimson/50 hover:text-crimson">
                    {ind}
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Gallery */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Gallery" title="A look at the" accent="work in motion." />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {service.gallery.map((src, i) => (
                <Reveal as="li" key={`${src}-${i}`} delay={i * 70} className="group">
                  <div className="overflow-hidden rounded-2xl hairline">
                    <img
                      src={src}
                      alt={`${service.title} project visual ${i + 1}`}
                      loading="lazy"
                      width={1024}
                      height={700}
                      className="aspect-4/3 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SectionHeading eyebrow="FAQ" title="Questions we hear" accent="most often." />
            <Reveal delay={100} className="mt-10">
              <Accordion type="single" collapsible className="w-full">
                {service.faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                    <AccordionTrigger className="text-left text-base font-semibold hover:text-crimson">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        {/* Other services */}
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Explore more" title="Other services from" accent="SARS Technologies." />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o, i) => (
                <Reveal as="li" key={o.slug} delay={i * 70}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: o.slug }}
                    className="lift flex h-full items-center gap-3 rounded-2xl hairline bg-surface/60 p-5 transition-colors hover:border-crimson/50"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-crimson/15 text-crimson">
                      <o.icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 text-sm font-semibold">{o.short}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-24 sm:pb-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="rounded-3xl bg-linear-to-br from-crimson to-crimson-glow p-10 text-center text-primary-foreground sm:p-16">
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to grow with {service.short}?
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
                  Talk to a senior strategist. We will review your current setup and send a
                  prioritised action plan — free, with no obligation.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/"
                    hash="contact"
                    className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Get Free Consultation
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/"
                    hash="contact"
                    className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Contact Us
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
