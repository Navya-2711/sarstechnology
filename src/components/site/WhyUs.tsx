import { Award, Clock, Gauge, Headphones, LineChart, Lock } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { useCountUp } from "@/hooks/use-reveal";

const reasons = [
  { icon: LineChart, title: "Revenue, not vanity", body: "Every engagement is scored against pipeline and revenue targets agreed before we begin." },
  { icon: Gauge, title: "Performance obsessed", body: "Sub-second builds, 90+ Lighthouse scores and Core Web Vitals compliance as standard." },
  { icon: Lock, title: "Enterprise governance", body: "NDAs, security reviews, documented handovers and full ownership of everything we build." },
  { icon: Headphones, title: "Dedicated strategist", body: "One senior point of contact who knows your business, reachable on Slack or WhatsApp." },
  { icon: Clock, title: "On-time, always", body: "Sprint-based delivery with published milestones — 98% of projects shipped on schedule." },
  { icon: Award, title: "Certified specialists", body: "Google Partner, Meta Business Partner and a team of certified analytics engineers." },
];

const counters = [
  { value: 340, suffix: "%", label: "Average organic growth" },
  { value: 4, suffix: ".8x", label: "Median return on ad spend" },
  { value: 11, suffix: " yrs", label: "Average client tenure" },
  { value: 98, suffix: "%", label: "On-time delivery" },
];

function Counter({ value, suffix, label }: (typeof counters)[number]) {
  const { ref, value: n } = useCountUp(value);
  return (
    <div className="rounded-2xl hairline bg-surface/50 p-6 text-center">
      <div className="font-display text-3xl font-extrabold sm:text-4xl">
        <span ref={ref}>{n}</span>
        <span className="text-crimson">{suffix}</span>
      </div>
      <p className="mt-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
    </div>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why choose us"
          title="The advantages our clients"
          accent="never give up."
          description="Trust is earned in the details — here is what working with a senior studio actually changes."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 70}>
              <div className="lift flex h-full gap-4 rounded-2xl hairline surface-ink p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-crimson/15 text-crimson">
                  <r.icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-bold">{r.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {counters.map((c) => (
            <Counter key={c.label} {...c} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
