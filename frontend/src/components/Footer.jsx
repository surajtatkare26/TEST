import { Link } from "react-router-dom";
import { Linkedin, Instagram, Facebook, Youtube, MessageCircle, Mail, Phone, MapPin, Download } from "lucide-react";
import { CATALOGUE_PDF_URL } from "@/lib/api";

const socials = [
  { Icon: Linkedin, href: "https://www.linkedin.com/company/vistaragifts", label: "LinkedIn", testId: "social-linkedin" },
  { Icon: Instagram, href: "https://www.instagram.com/vistaragifts", label: "Instagram", testId: "social-instagram" },
  { Icon: Facebook, href: "https://www.facebook.com/vistaragifts", label: "Facebook", testId: "social-facebook" },
  { Icon: Youtube, href: "https://www.youtube.com/@vistaragifts", label: "YouTube", testId: "social-youtube" },
  { Icon: MessageCircle, href: "https://wa.me/919967615796", label: "WhatsApp", testId: "social-whatsapp" },
];

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative bg-emerald-950 text-white mt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white/10 text-[#D4AF37] font-display text-xl font-bold">V</span>
            <div>
              <div className="font-display text-xl font-bold tracking-tight">Vistara Gifts</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/60">Corporate Gifting</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Premium corporate gifting solutions trusted by HR teams, procurement leaders and marketing departments across India.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {socials.map(({ Icon, href, label, testId }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                data-testid={testId}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-white/15 text-white/80 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-white/70">
            <li><Link data-testid="footer-link-home" to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
            <li><Link data-testid="footer-link-about" to="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
            <li><Link data-testid="footer-link-contact" to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact</Link></li>
            <li><Link data-testid="footer-link-privacy" to="/privacy-policy" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</Link></li>
            <li><Link data-testid="footer-link-terms" to="/terms-and-conditions" className="hover:text-[#D4AF37] transition-colors">Terms & Conditions</Link></li>
            <li>
              <a
                data-testid="footer-download-catalogue"
                href={CATALOGUE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#D4AF37] transition-colors"
              >
                <Download className="w-3.5 h-3.5" /> Download Catalogue
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#D4AF37] mt-0.5" />
              <a href="tel:+919967615796" data-testid="footer-phone" className="hover:text-[#D4AF37] transition-colors">+91 99676 15796</a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#D4AF37] mt-0.5" />
              <a href="mailto:connect@vistaragifts.com" data-testid="footer-email" className="hover:text-[#D4AF37] transition-colors">connect@vistaragifts.com</a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5" />
              <span>204, Lotus Corporate Park,<br />Western Express Highway,<br />Goregaon East, Mumbai 400063</span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-display text-base font-semibold mb-4 text-white">Business Hours</h4>
          <ul className="space-y-2 text-sm text-white/70">
            <li className="flex justify-between"><span>Monday – Saturday</span><span className="text-white">9:00 AM – 7:00 PM</span></li>
            <li className="flex justify-between"><span>Sunday</span><span className="text-white/50">Closed</span></li>
          </ul>
          <div className="mt-6 p-4 rounded-lg bg-white/5 border border-white/10">
            <div className="text-[11px] uppercase tracking-widest text-[#D4AF37] mb-1">Bulk Enquiries</div>
            <div className="text-sm">Minimum order quantity from 50 units. Dedicated account manager assigned.</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p data-testid="footer-copyright" className="text-xs text-white/60">© 2026 Vistara Gifts. All Rights Reserved.</p>
          <p className="text-xs text-white/50">Crafted with care for businesses across India.</p>
        </div>
      </div>
    </footer>
  );
}
