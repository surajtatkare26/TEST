import LegalLayout from "@/components/LegalLayout";
import useSEO from "@/hooks/useSEO";

export default function Terms() {
  useSEO({
    title: "Terms & Conditions | Vistara Gifts",
    description: "Terms governing the use of the Vistara Gifts website, quotations, orders, shipping and intellectual property.",
    canonicalPath: "/terms-and-conditions",
  });
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      subtitle="The terms that govern use of this website and our services."
      lastUpdated="January 2026"
      testId="page-terms"
      sections={[
        {
          heading: "1. Website Usage",
          body: (
            <p>By accessing or using the Vistara Gifts website you agree to be bound by these Terms & Conditions and all applicable laws and regulations. If you do not agree with any part of these terms, you must not use the website. We reserve the right to modify, suspend or discontinue any portion of the website at any time without notice.</p>
          ),
        },
        {
          heading: "2. Product Information",
          body: (
            <p>We make every effort to display, as accurately as possible, the colours, dimensions, materials and specifications of our products. However, slight variations may occur due to differences in display devices, manufacturing batches and customisation. Images on the website are indicative; physical samples can be arranged on request for bulk orders.</p>
          ),
        },
        {
          heading: "3. Quotations & Pricing",
          body: (
            <p>All quotations are valid for the period specified in the proposal (typically 15 days) and are subject to change thereafter. Prices are exclusive of applicable taxes (GST), customisation charges, shipping and any additional services unless explicitly mentioned. Final pricing is confirmed in the approved purchase order or proforma invoice.</p>
          ),
        },
        {
          heading: "4. Intellectual Property",
          body: (
            <p>All content on this website — including text, graphics, logos, images, product designs and software — is the property of Vistara Gifts or its licensors and is protected by Indian and international intellectual property laws. You may not reproduce, modify, distribute or commercially exploit any content without prior written consent. Customer-supplied artwork remains the property of the customer; the customer represents that they have the right to use such artwork.</p>
          ),
        },
        {
          heading: "5. Order Processing",
          body: (
            <>
              <p>Orders are confirmed only upon receipt of a written purchase order and the applicable advance payment as outlined in the proforma invoice. Production timelines commence from the date of artwork approval. Any changes to specifications, quantities or designs after approval may impact pricing and delivery timelines.</p>
              <p>We reserve the right to refuse or cancel any order at our discretion, including in cases of pricing errors, product unavailability or suspected fraudulent activity.</p>
            </>
          ),
        },
        {
          heading: "6. Shipping & Delivery",
          body: (
            <p>We offer pan-India delivery through reputed logistics partners. Estimated delivery timelines are provided in the proposal and are subject to factors such as order volume, customisation complexity, payment realisation and unforeseen events. Risk in the goods passes to the customer upon dispatch from our facility. Any short receipt or damage in transit must be reported within 48 hours of delivery.</p>
          ),
        },
        {
          heading: "7. Limitation of Liability",
          body: (
            <p>To the maximum extent permitted by law, Vistara Gifts shall not be liable for any indirect, incidental, special, consequential or punitive damages, including loss of profits, goodwill or business opportunity, arising out of or in connection with the use of our website, products or services. Our total liability for any direct claim shall not exceed the value of the specific order giving rise to such claim.</p>
          ),
        },
        {
          heading: "8. Governing Law",
          body: (
            <p>These Terms & Conditions are governed by the laws of India. Any dispute arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the courts at Mumbai, Maharashtra.</p>
          ),
        },
        {
          heading: "9. Contact Information",
          body: (
            <p>For any clarification regarding these Terms & Conditions, please contact us at <a href="mailto:info@vistaragifts.com" className="text-emerald-950 underline">info@vistaragifts.com</a> or call <a href="tel:+919876543210" className="text-emerald-950 underline">+91 98765 43210</a>.</p>
          ),
        },
      ]}
    />
  );
}
