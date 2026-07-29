import { Compass, Eye, HeartHandshake, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const pillars = [
  {
    icon: Compass,
    title: "Our Mission",
    body: "To turn every click into measurable commercial value through disciplined strategy, elegant design and clean engineering.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "To be the growth partner ambitious companies trust when the brief is difficult and the stakes are high.",
  },
  {
    icon: HeartHandshake,
    title: "Our Values",
    body: "Radical transparency, senior-only teams, obsessive craft, and reporting you can actually take to the boardroom.",
  },
  {
    icon: ShieldCheck,
    title: "Our Commitment",
    body: "Fixed timelines, documented deliverables and a dedicated strategist for the full lifecycle of your account.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About SARS Technologies"
              title="A senior studio built for"
              accent="serious growth."
              description="We are strategists, performance marketers, designers and engineers working as one team. No account-manager relay races, no junior hand-offs — the people who plan your growth are the people who build it."
            />
            <Reveal delay={120} className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Senior-only delivery team",
                "Revenue-first reporting",
                "Transparent weekly sprints",
                "In-house design & engineering",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl hairline bg-surface/50 px-4 py-3">
                  <span className="size-2 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                  <span className="min-w-0 text-sm font-medium">{item}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 90}>
                <div className="lift h-full rounded-2xl hairline surface-ink p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-crimson/15 text-crimson">
                    <p.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
