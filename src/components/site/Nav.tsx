import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.jpg";


const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-us", label: "Why Us" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#countries", label: "Countries" },
  { href: "#faq", label: "FAQ" },
];


export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass-strong py-2" : "bg-transparent py-4",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link to="/" hash="top" className="flex min-w-0 items-center gap-2.5">
          <img
            src={logo}
            alt="SARS Technologies logo"
            width={1000}
            height={1000}
            className="h-9 w-auto shrink-0 sm:h-10"
          />
          <span className="sr-only">SARS Technologies</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                to="/"
                hash={l.href.slice(1)}
                className="relative text-sm font-medium text-muted-foreground transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-crimson after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}

        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            hash="contact"
            className="hidden rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:glow-ring hover:brightness-110 sm:inline-flex"
          >
            Get a Free Audit
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-xl hairline bg-surface/60 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="mx-5 mt-3 rounded-2xl glass p-4 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  to="/"
                  hash={l.href.slice(1)}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/"
                hash="contact"
                onClick={() => setOpen(false)}
                className="mt-2 block rounded-xl bg-crimson px-3 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Get a Free Audit
              </Link>
            </li>

          </ul>
        </div>
      ) : null}
    </header>
  );
}
