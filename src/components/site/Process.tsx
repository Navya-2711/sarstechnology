import { Reveal, SectionHeading } from "./Reveal";

const steps = [
  { n: "01", title: "Consultation", body: "A deep discovery session on your market, margins and goals. We leave with a shared definition of success." },
  { n: "02", title: "Research & Strategy", body: "Competitor teardown, keyword economics, funnel mapping and a prioritised 90-day roadmap." },
  { n: "03", title: "Design & Prototyping", body: "Wireframes to polished UI, reviewed with you in the browser — never a static PDF." },
  { n: "04", title: "Build & Campaign Setup", body: "Clean, accessible engineering and tracking-complete campaign architecture ready for launch." },
  { n: "05", title: "Launch & Optimise", body: "Controlled release, QA across devices, then weekly experiments against your KPI targets." },
  { n: "06", title: "Report & Scale", body: "Boardroom-ready reporting, quarterly strategy reviews and a plan for the next growth curve." },
];

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our process"
          title="From first call to"
          accent="measurable delivery."
          description="A transparent six-stage method refined across 480+ engagements."
        />

        <ol className="relative mt-14 space-y-4 before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-linear-to-b before:from-crimson/60 before:via-border before:to-transparent sm:before:left-1/2">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80} className="relative">
              <div
                className={`grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:grid-cols-2 sm:gap-10 ${
                  i % 2 ? "sm:[&>article]:col-start-2" : ""
                }`}
              >
                <span
                  className="z-10 grid size-12 place-items-center rounded-2xl hairline bg-surface font-display text-sm font-extrabold text-crimson sm:absolute sm:left-1/2 sm:-translate-x-1/2"
                  aria-hidden="true"
                >
                  {s.n}
                </span>
                <article
                  className={`lift rounded-2xl hairline bg-surface/60 p-6 ${i % 2 ? "sm:ml-10" : "sm:mr-10"}`}
                >
                  <h3 className="text-lg font-bold">
                    <span className="mr-2 text-crimson sm:hidden">{s.n}</span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </article>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
