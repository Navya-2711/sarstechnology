import { useEffect, useState } from "react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { useCountUp } from "@/hooks/use-reveal";

const stats = [
  { value: 480, suffix: "+", label: "Projects delivered" },
  { value: 12, suffix: "M+", label: "Ad spend managed" },
  { value: 96, suffix: "%", label: "Client retention" },
  { value: 7, suffix: "", label: "Countries served" },
];

function Stat({ value, suffix, label }: (typeof stats)[number]) {
  const { ref, value: n } = useCountUp(value);
  return (
    <div className="min-w-0">
      <div className="font-display text-2xl font-extrabold sm:text-3xl lg:text-4xl">
        <span ref={ref}>{n}</span>
        <span className="text-crimson">{suffix}</span>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted-foreground sm:text-sm sm:tracking-[0.12em]">
        {label}
      </p>
    </div>
  );
}

export function Hero() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => setOffset(Math.min(window.scrollY, 700) * 0.18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="top" className="relative isolate flex min-h-dvh items-center overflow-hidden pt-28 pb-16">
      <img
        src={heroImg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        fetchPriority="high"
        style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.08)` }}
        className="absolute inset-0 -z-20 size-full object-cover opacity-70 will-change-transform"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_70%_20%,transparent,var(--background)_72%)]" />
      <div
        className="animate-pulse-glow absolute -left-24 top-1/3 -z-10 size-80 rounded-full bg-crimson/25 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            <Sparkles className="size-3.5 text-crimson" aria-hidden="true" />
            Digital growth partner since 2014
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            We engineer digital
            <span className="block text-gradient">brands that dominate.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            SARS Technologies is a full-stack digital marketing and web engineering studio building
            revenue-focused websites, search visibility and paid campaigns for ambitious companies
            across seven countries.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-crimson px-7 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:glow-ring hover:brightness-110"
            >
              Start your project
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full glass px-7 py-4 text-sm font-semibold text-foreground transition-colors duration-300 hover:bg-surface-2"
            >
              <PlayCircle className="size-4 text-crimson" aria-hidden="true" />
              See our work
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
