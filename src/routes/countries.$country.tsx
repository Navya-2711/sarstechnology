import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/Contact";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import { getCountry, countries } from "@/data/countries";
import { services } from "@/data/services";
import { BarChart3, Search, MousePointerClick, Share2, Code2 } from "lucide-react";

export const Route = createFileRoute("/countries/$country")({
  loader: ({ params }) => {
    const country = getCountry(params.country);
    if (!country) throw notFound();
    return { title: country.name, description: country.description };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} — SARS Technologies`
      : "Country — SARS Technologies";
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
  component: CountryDetail,
});

function CountryDetail() {
  const { country } = Route.useParams();
  const countryData = getCountry(country)!;

  const serviceIcons: Record<string, any> = {
    "digital-marketing": BarChart3,
    "seo": Search,
    "google-ads-ppc": MousePointerClick,
    "social-media-marketing": Share2,
    "web-design-development": Code2,
  };

  return (
    <div className="min-h-dvh overflow-x-hidden">
      <Nav />
      <main>
        {/* Hero banner */}
        <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden">
          <img
            src={countryData.backgroundImage}
            alt={`${countryData.name} business landscape`}
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 to-background/50" />
          <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                <img
                  src={countryData.flag}
                  alt={`${countryData.name} flag`}
                  className="h-6 w-8 rounded-md object-cover"
                />
                Global Services
              </span>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                {countryData.description}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Premium digital marketing and web development solutions tailored for businesses in {countryData.name}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/"
                  hash="contact"
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:glow-ring hover:brightness-110"
                >
                  Get Free Consultation
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  to="/"
                  hash="services"
                  className="inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-6 py-3.5 text-sm font-semibold transition-colors hover:border-crimson/50 hover:text-crimson"
                >
                  All Services
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Our Services"
              title="Premium Digital Solutions"
              accent="in Your Country."
            />
            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const ServiceIcon = serviceIcons[s.slug];
                return (
                  <Reveal as="li" key={s.slug} delay={i * 80}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: s.slug }}
                      className="lift group block h-full"
                    >
                      <article className="relative flex h-full flex-col overflow-hidden rounded-2xl hairline bg-surface/60 transition-all duration-300 group-hover:border-crimson/50">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={s.image}
                        alt={`${s.title} in ${countryData.name}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>
                    <div className="relative flex flex-1 flex-col p-7">
                      <div
                        className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-crimson/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-crimson to-crimson-glow text-primary-foreground">
                        <ServiceIcon className="size-5.5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 text-xl font-bold">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                      <div className="mt-auto pt-6">
                        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson">
                          Learn More
                          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Other Countries */}
        <section className="py-20 sm:py-28 bg-linear-to-br from-surface/30 to-background">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Other Markets"
              title="Explore Our"
              accent="Global Presence."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {countries.filter(c => c.slug !== country).map((c, i) => (
                <Reveal as="li" key={c.slug} delay={i * 70}>
                  <Link
                    to="/countries/$country"
                    params={{ country: c.slug }}
                    className="lift flex h-full items-center gap-3 rounded-2xl hairline bg-surface/60 p-5 transition-colors hover:border-crimson/50"
                  >
                    <img
                      src={c.flag}
                      alt={`${c.name} flag`}
                      className="h-8 w-10 rounded-md object-cover"
                    />
                    <span className="min-w-0 text-sm font-semibold">{c.name}</span>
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
                  Ready to Grow Your Business in {countryData.name}?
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
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    to="/"
                    hash="contact"
                    className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-primary-foreground/10"
                  >
                    Request a Quote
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
