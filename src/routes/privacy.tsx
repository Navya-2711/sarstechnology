import { createFileRoute, Link } from "@tanstack/react-router";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";

const title = "Privacy Policy — SARS Technologies";
const description =
  "How SARS Technologies collects, uses, stores and protects the personal information of website visitors and clients.";

export const Route = createFileRoute("/privacy")({
  component: Privacy,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

const sections = [
  {
    h: "Information we collect",
    p: "We collect the details you submit through our enquiry form — name, work email, company and project description — plus standard analytics data such as pages viewed and referring source.",
  },
  {
    h: "How we use your information",
    p: "Your information is used solely to respond to your enquiry, deliver contracted services, and improve the performance of this website. We never sell personal data.",
  },
  {
    h: "Cookies and analytics",
    p: "We use privacy-respecting analytics to understand aggregate traffic patterns. You can block cookies in your browser without losing access to any part of this site.",
  },
  {
    h: "Data retention",
    p: "Enquiry records are retained for 24 months unless you ask us to remove them sooner. Client records are retained for the period required by applicable tax and contract law.",
  },
  {
    h: "Your rights",
    p: "You may request access to, correction of, or deletion of your personal data at any time by emailing hello@sarstechnologies.com. We respond to all requests within 30 days.",
  },
  {
    h: "Contact",
    p: "SARS Technologies Ltd, 18 Harcourt Street, London W1H 4HG, United Kingdom — hello@sarstechnologies.com.",
  },
];

function Privacy() {
  return (
    <div className="min-h-dvh overflow-x-hidden">
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pt-36 pb-24 sm:px-8">
        <h1 className="text-4xl font-extrabold sm:text-5xl">
          Privacy <span className="text-gradient">Policy</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated 28 July 2026</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold">{s.h}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>
        <Link
          to="/"
          className="mt-12 inline-flex rounded-full bg-crimson px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Back to home
        </Link>
      </main>
      <Footer />
    </div>
  );
}
