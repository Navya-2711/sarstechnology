import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Process } from "@/components/site/Process";
import { Portfolio } from "@/components/site/Portfolio";
import { Testimonials } from "@/components/site/Testimonials";
import { Countries } from "@/components/site/Countries";
import { Faq, faqs } from "@/components/site/Faq";
import { Contact, WhatsAppButton } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const title = "SARS Technologies — Digital Marketing & Web Development Agency";
const description =
  "SARS Technologies is a premium digital marketing and website development studio delivering SEO, Google Ads, social media and high-performance web builds across 7 countries.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "SARS Technologies",
          description,
          email: "hello@sarstechnologies.com",
          telephone: "+1-415-555-0182",
          address: {
            "@type": "PostalAddress",
            streetAddress: "18 Harcourt Street",
            addressLocality: "London",
            postalCode: "W1H 4HG",
            addressCountry: "GB",
          },
          areaServed: [
            "United States",
            "United Kingdom",
            "Canada",
            "Australia",
            "India",
            "United Arab Emirates",
            "New Zealand",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-dvh overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Process />
        <Portfolio />
        <Testimonials />
        <div id="countries">
          <Countries />
        </div>
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <Toaster />
    </div>
  );
}
