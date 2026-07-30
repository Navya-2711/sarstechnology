import { useState } from "react";
import { z } from "zod";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal, SectionHeading } from "./Reveal";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().max(80),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
});

const details = [
  { icon: Mail, label: "Email", value: "sarstechnologies561@gmail.com", href: "mailto:sarstechnologies561@gmail.com" },
  { icon: Phone, label: "Phone", value: "+918977997854", href: "tel:+918977997854" },
  { icon: MapPin, label: "Location", value: "Hyderabad, Telangana", href: null },
  { icon: Clock, label: "Hours", value: "24 Hours", href: null },
];

export function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        next[String(i.path[0])] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success("Thanks — your enquiry is with our strategy team.", {
        description: "We reply to every message within one business day.",
      });
    }, 700);
  };

  const field =
    "w-full rounded-xl hairline bg-surface/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-crimson focus:ring-2 focus:ring-crimson/40";

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build your next"
          accent="growth chapter."
          description="Tell us about your goals and we will come back with a prioritised plan within one business day."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <Reveal>
            <form onSubmit={onSubmit} noValidate className="rounded-2xl hairline surface-ink p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Full name
                  </label>
                  <input id="name" name="name" className={field} placeholder="Jane Doe" maxLength={100} />
                  {errors.name ? <p className="mt-1.5 text-xs text-destructive">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Work email
                  </label>
                  <input id="email" name="email" type="email" className={field} placeholder="jane@company.com" maxLength={255} />
                  {errors.email ? <p className="mt-1.5 text-xs text-destructive">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="company" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Company
                  </label>
                  <input id="company" name="company" className={field} placeholder="Company Ltd." maxLength={120} />
                </div>
                <div>
                  <label htmlFor="service" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Service
                  </label>
                  <select id="service" name="service" defaultValue="Digital Marketing" className={field}>
                    {["Digital Marketing", "SEO", "Google Ads (PPC)", "Social Media Marketing", "Website Design & Development"].map((s) => (
                      <option key={s} value={s} className="bg-surface">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Project details
                </label>
                <textarea id="message" name="message" rows={5} maxLength={1000} className={field} placeholder="What are you trying to achieve, and by when?" />
                {errors.message ? <p className="mt-1.5 text-xs text-destructive">{errors.message}</p> : null}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-7 py-4 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:glow-ring hover:brightness-110 disabled:opacity-60 sm:w-auto"
              >
                {sending ? "Sending…" : "Send enquiry"}
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <ul className="grid gap-4 rounded-2xl hairline bg-surface/50 p-6">
              {details.map((d) => (
                <li key={d.label} className="flex min-w-0 items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-crimson/15 text-crimson">
                    <d.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-[0.14em] text-muted-foreground">{d.label}</span>
                    {d.href ? (
                      <a href={d.href} className="block break-words text-sm font-semibold hover:text-crimson">
                        {d.value}
                      </a>
                    ) : (
                      <span className="block break-words text-sm font-semibold">{d.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="overflow-hidden rounded-2xl hairline">
              <iframe
                title="SARS Technologies studio location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.538831100301!2d78.3788131!3d17.4339057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93bd18410b0f%3A0x8d7e3fea891858ce!2sT-Hub!5e0!3m2!1sen!2sin!4v1785425003918!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full grayscale-[0.5] contrast-125"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/14155550182"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SARS Technologies on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-crimson glow-ring transition-transform duration-300 hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="size-7 fill-primary-foreground" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.5 9.5 0 0 1-4.83-1.32l-.35-.2-3.59.94.96-3.5-.23-.36a9.44 9.44 0 0 1-1.45-5.05c0-5.22 4.27-9.47 9.51-9.47 2.54 0 4.92.99 6.71 2.78a9.4 9.4 0 0 1 2.78 6.7c0 5.22-4.27 9.48-9.5 9.48M20.46 3.53A11.4 11.4 0 0 0 12.05 0C5.77 0 .66 5.09.66 11.35c0 2 .52 3.95 1.52 5.67L.56 24l7.13-1.86a11.4 11.4 0 0 0 5.44 1.38h.01c6.28 0 11.39-5.09 11.39-11.35 0-3.03-1.18-5.88-3.33-8.02" />
      </svg>
    </a>
  );
}
