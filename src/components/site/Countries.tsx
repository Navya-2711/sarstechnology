import { Reveal, SectionHeading } from "./Reveal";

const countries = [
  { code: "us", name: "United States", city: "New York · Austin" },
  { code: "gb", name: "United Kingdom", city: "London · Manchester" },
  { code: "ca", name: "Canada", city: "Toronto · Vancouver" },
  { code: "au", name: "Australia", city: "Sydney · Melbourne" },
  { code: "in", name: "India", city: "Bengaluru · Mumbai" },
  { code: "ae", name: "United Arab Emirates", city: "Dubai · Abu Dhabi" },
  { code: "nz", name: "New Zealand", city: "Auckland · Wellington" },
];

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

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {countries.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 60}>
              <div className="lift group h-full rounded-2xl hairline bg-surface/50 p-6 text-center">
                <img
                  src={`https://flagcdn.com/w80/${c.code}.png`}
                  srcSet={`https://flagcdn.com/w160/${c.code}.png 2x`}
                  alt={`Flag of ${c.name}`}
                  loading="lazy"
                  width={80}
                  height={60}
                  className="mx-auto h-11 w-16 rounded-md object-cover shadow-[var(--shadow-soft)] transition-transform duration-500 group-hover:scale-110"
                />
                <h3 className="mt-4 text-sm font-bold">{c.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{c.city}</p>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={420}>
            <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-linear-to-br from-crimson to-crimson-glow p-6 text-center text-primary-foreground">
              <span className="font-display text-3xl font-extrabold">7</span>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] opacity-90">Markets served</p>
            </div>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
