import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import { Reveal, SectionHeading } from "./Reveal";
import { cn } from "@/lib/utils";

const categories = ["All", "Web Development", "SEO", "Paid Media", "Social"] as const;

const projects = [
  { title: "Aurelia Commerce", category: "Web Development", result: "+212% conversion rate", img: work1, alt: "Dark e-commerce website design shown on a laptop" },
  { title: "Northwind Analytics", category: "SEO", result: "3.4x organic sessions", img: work2, alt: "Marketing analytics dashboard with red charts on a monitor" },
  { title: "Volta Social", category: "Social", result: "8.1M organic reach", img: work3, alt: "Smartphone displaying a social media campaign feed" },
  { title: "Meridian Group", category: "Paid Media", result: "5.6x return on ad spend", img: work2, alt: "Campaign performance dashboard on a dark screen" },
  { title: "Halcyon Studio", category: "Web Development", result: "0.9s largest paint", img: work1, alt: "Portfolio website mockup on a laptop in a dark studio" },
  { title: "Kestrel Retail", category: "SEO", result: "#1 for 140 keywords", img: work3, alt: "Mobile retail app interface on a reflective surface" },
];

export function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Results we are"
          accent="proud to sign."
          description="A sample of recent engagements across commerce, SaaS and professional services."
        />

        <Reveal delay={80} className="mt-10 flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                active === c
                  ? "bg-crimson text-primary-foreground glow-ring"
                  : "hairline bg-surface/50 text-muted-foreground hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 70} className="group">
              <article className="lift relative overflow-hidden rounded-2xl hairline bg-surface">
                <div className="aspect-4/3 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                    {p.category}
                  </span>
                  <h3 className="mt-2 text-lg font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground transition-all duration-500 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-16 sm:group-hover:opacity-100">
                    {p.result}
                  </p>
                </div>
                <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full glass opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="size-4 text-crimson" aria-hidden="true" />
                </span>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
