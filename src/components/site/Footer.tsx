import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.jpg";
import { services } from "@/data/services";

type FooterLink = { label: string; hash?: string; to?: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Quick Links",
    links: [
      { label: "About", hash: "about" },
      { label: "Why Us", hash: "why-us" },
      { label: "Our Process", hash: "process" },
      { label: "Portfolio", hash: "work" },
      { label: "Contact", hash: "contact" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({ label: s.short, to: `/services/${s.slug}` })),
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", hash: "faq" },
      { label: "Client Stories", hash: "work" },
      { label: "Free Growth Audit", hash: "contact" },
      { label: "Countries We Serve", hash: "top" },
    ],
  },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Twitter, label: "X" },
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border surface-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm">
            <Link to="/" hash="top" className="inline-flex items-center">
              <img
                src={logo}
                alt="SARS Technologies logo"
                loading="lazy"
                width={1000}
                height={500}
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A senior digital marketing and web engineering studio building measurable growth for
              ambitious companies in seven countries.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href="#top"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-xl hairline bg-surface/60 text-muted-foreground transition-colors hover:border-crimson/50 hover:text-crimson"
                  >
                    <s.icon className="size-4.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em]">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to ?? "/"}
                      hash={l.to ? undefined : l.hash}
                      className="text-sm text-muted-foreground transition-colors hover:text-crimson"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} SARS Technologies Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy" className="text-xs text-muted-foreground transition-colors hover:text-crimson">
              Privacy Policy
            </Link>
            <Link to="/" hash="contact" className="text-xs text-muted-foreground transition-colors hover:text-crimson">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
