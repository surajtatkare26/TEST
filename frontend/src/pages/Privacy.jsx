import LegalLayout from "@/components/LegalLayout";
import useSEO from "@/hooks/useSEO";

export default function Privacy() {
  useSEO({
    title: "Privacy Policy | Vistara Gifts",
    description: "How Vistara Gifts collects, uses, stores and protects your personal information.",
    canonicalPath: "/privacy-policy",
  });
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      subtitle="How Vistara Gifts collects, uses and protects your information."
      lastUpdated="January 2026"
      testId="page-privacy"
      sections={[
        {
          heading: "1. Information Collection",
          body: (
            <>
              <p>Vistara Gifts ("we", "our", "us") collects information you voluntarily provide through our website, contact forms, quotation requests, email correspondence and telephone enquiries. This may include your name, company name, designation, email address, phone number, billing/shipping address and the details of your gifting requirement.</p>
              <p>We also collect limited technical data automatically when you visit our website, such as IP address, browser type, device information, referring URL, pages visited and time spent on each page, primarily to improve performance and user experience.</p>
            </>
          ),
        },
        {
          heading: "2. Use of Information",
          body: (
            <>
              <p>Information collected is used to:</p>
              <ul>
                <li>Respond to enquiries and provide quotations for corporate gifting solutions.</li>
                <li>Process and fulfil orders, including production, branding, packaging and delivery.</li>
                <li>Communicate updates regarding your order, samples, mock-ups and approvals.</li>
                <li>Send periodic catalogues, festive product offerings and relevant marketing communications (you may opt out at any time).</li>
                <li>Improve our website, services and customer experience.</li>
                <li>Comply with applicable legal, accounting and tax obligations.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "3. Data Protection",
          body: (
            <p>We implement reasonable administrative, physical and technical safeguards designed to protect your personal information from unauthorised access, disclosure, alteration or destruction. Access to client data is restricted to authorised personnel on a need-to-know basis. However, no method of transmission over the Internet or electronic storage is 100% secure; we cannot guarantee absolute security.</p>
          ),
        },
        {
          heading: "4. Cookies",
          body: (
            <p>Our website uses cookies and similar tracking technologies to remember preferences, maintain sessions and analyse traffic. You can configure your browser to refuse cookies or alert you when cookies are being sent; certain portions of the site may not function correctly if cookies are disabled.</p>
          ),
        },
        {
          heading: "5. Third Party Services",
          body: (
            <p>We may share necessary information with trusted third-party service providers — such as courier and logistics partners, payment processors, IT/hosting providers and analytics tools — strictly for the purpose of delivering our services. These third parties are contractually required to protect your information and use it only for the specified purpose.</p>
          ),
        },
        {
          heading: "6. User Rights",
          body: (
            <>
              <p>Subject to applicable law, you have the right to:</p>
              <ul>
                <li>Access the personal information we hold about you.</li>
                <li>Request correction of inaccurate or incomplete information.</li>
                <li>Request deletion of your information where there is no legitimate business reason for us to retain it.</li>
                <li>Opt out of marketing communications.</li>
                <li>Withdraw any consent previously provided.</li>
              </ul>
              <p>To exercise these rights, please write to <a href="mailto:info@vistaragifts.com" className="text-emerald-950 underline">info@vistaragifts.com</a>.</p>
            </>
          ),
        },
        {
          heading: "7. Contact Information",
          body: (
            <p>For any questions regarding this Privacy Policy or our data practices, please contact us at <a href="mailto:info@vistaragifts.com" className="text-emerald-950 underline">info@vistaragifts.com</a> or call <a href="tel:+919876543210" className="text-emerald-950 underline">+91 98765 43210</a>.</p>
          ),
        },
        {
          heading: "8. Updates to Policy",
          body: (
            <p>We may update this Privacy Policy from time to time to reflect changes to our practices or for legal, operational or regulatory reasons. The updated version will be posted on this page with a revised "Last Updated" date. We encourage you to review this page periodically.</p>
          ),
        },
      ]}
    />
  );
}
