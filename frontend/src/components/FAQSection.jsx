import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is the minimum order quantity (MOQ) for corporate gifts?",
    a: "Our standard MOQ is 50 units for most categories, though some premium executive gifts and curated hampers can start at 25 units. For tech accessories, drinkware and apparel, larger MOQs (typically 100+) unlock significantly better unit pricing — your account manager will guide you to the most cost-effective combination.",
  },
  {
    q: "Can you customise products with our logo, brand colours and packaging?",
    a: "Yes — full custom branding is core to what we do. We offer screen printing, laser engraving, embroidery, full-colour UV printing, debossing and bespoke packaging with your colour palette, monogram and inserts. Digital mock-ups are shared for approval before production begins.",
  },
  {
    q: "What is the typical turnaround time from approval to delivery?",
    a: "Most standard branded merchandise orders ship within 10–14 working days from artwork approval. Highly customised welcome kits or festive hampers typically take 18–25 working days. For time-sensitive launches, we offer expedited production with prior planning.",
  },
  {
    q: "How is pricing structured? Is it volume-based?",
    a: "Yes — we offer transparent volume-based corporate pricing. Quotations include the unit cost, branding charges, packaging and delivery, with applicable GST shown separately. The more units, the better the per-piece economics. Final pricing is locked in the proforma invoice.",
  },
  {
    q: "Do you provide samples before we place the bulk order?",
    a: "Absolutely. For bulk orders we can arrange physical samples (chargeable or adjustable against the final invoice, depending on the product). Digital 3D mock-ups and branded packaging visuals are always shared at no cost for approval.",
  },
  {
    q: "What are your payment terms and delivery coverage?",
    a: "We work on a standard 50% advance with the purchase order and 50% before dispatch model. Established clients may avail extended terms. We deliver pan-India through reputed logistics partners (Blue Dart, Delhivery, DTDC) with real-time tracking, including all metros and tier 2/3 cities.",
  },
];

export default function FAQSection() {
  return (
    <section className="py-20 md:py-28 bg-white" data-testid="section-faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Frequently Asked Questions</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight leading-tight">
            Everything procurement<br />teams want to know.
          </h2>
          <span className="gold-rule mt-6" />
          <p className="mt-6 text-gray-600 leading-relaxed">
            Quick answers on MOQs, customisation, turnaround and delivery. Need something more specific? Our team responds to enquiries within 24 hours.
          </p>
          <div className="mt-8 p-6 rounded-xl bg-[#FAF7F1] border border-gray-100">
            <div className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">Still curious?</div>
            <div className="text-sm text-gray-700">
              Reach us at <a href="mailto:connect@vistaragifts.com" className="text-emerald-950 font-medium underline">connect@vistaragifts.com</a> or call <a href="tel:+919967615796" className="text-emerald-950 font-medium underline">+91 99676 15796</a>.
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Accordion type="single" collapsible defaultValue="faq-0" className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`faq-item-${i}`}
                className="border border-gray-200 rounded-xl px-5 bg-white data-[state=open]:border-emerald-950/40 data-[state=open]:bg-[#FAF7F1] transition-colors"
              >
                <AccordionTrigger className="text-left font-display text-base md:text-lg font-semibold text-emerald-950 hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm md:text-[15px] text-gray-700 leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
