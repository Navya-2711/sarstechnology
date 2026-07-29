import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal, SectionHeading } from "./Reveal";

export const faqs = [
  {
    q: "How quickly can we start and see results?",
    a: "Onboarding takes 5–7 working days. Paid media typically shows movement in the first 30 days, while SEO programmes compound meaningfully from month three onwards.",
  },
  {
    q: "Do you work on retainers or fixed-price projects?",
    a: "Both. Websites and rebuilds are fixed-scope with milestone billing; marketing programmes run as monthly retainers with a rolling 30-day notice after the initial term.",
  },
  {
    q: "Who owns the website, ad accounts and data?",
    a: "You do — always. Every asset is created in your accounts, documented and handed over in full. There is no lock-in of any kind.",
  },
  {
    q: "What size of business do you usually work with?",
    a: "Most clients are established SMEs and mid-market companies spending between $5k and $250k per month on growth, plus selected enterprise divisions.",
  },
  {
    q: "How do you report performance?",
    a: "A live dashboard plus a monthly written review covering revenue, pipeline, CAC and experiment outcomes — written by your strategist, not auto-generated.",
  },
  {
    q: "Can you work with our in-house marketing team?",
    a: "Yes. We frequently operate as an embedded extension of in-house teams, covering the specialist gaps rather than replacing them.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers before you"
          accent="even ask."
        />
        <Reveal delay={100} className="mt-12">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="overflow-hidden rounded-2xl hairline bg-surface/50 px-5 data-[state=open]:border-crimson/40"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
