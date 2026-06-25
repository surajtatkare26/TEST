import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, Download, ShieldCheck, Sparkles, Truck, Package, BadgeIndianRupee,
  HeartHandshake, Gift, Briefcase, Megaphone, Crown, Pencil, Laptop, Award,
  Boxes, ShoppingBag, Building2, Rocket, Factory, Landmark, GraduationCap,
  Stethoscope, Home as HomeIcon, Hotel, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CATALOGUE_PDF_URL } from "@/lib/api";
import ClientLogos from "@/components/ClientLogos";
import FAQSection from "@/components/FAQSection";
import useSEO from "@/hooks/useSEO";

const heroImg = "https://images.unsplash.com/photo-1760804876422-7efb73b58048?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwzfHxwcmVtaXVtJTIwZ2lmdCUyMGJveHxlbnwwfHx8fDE3ODIzNjk1OTV8MA&ixlib=rb-4.1.0&q=85";

const whyChoose = [
  { Icon: Sparkles, title: "Premium Quality Products", desc: "Curated from trusted manufacturers, every item meets a strict quality bar before it reaches your team." },
  { Icon: Pencil, title: "Complete Custom Branding", desc: "Logos, monograms, packaging — end-to-end branding so every gift looks unmistakably yours." },
  { Icon: Truck, title: "Pan India Delivery", desc: "Reliable doorstep delivery across all metros and tier 2/3 cities with real-time tracking." },
  { Icon: Boxes, title: "Bulk Order Support", desc: "From 50 to 50,000 units — streamlined production and packaging for any volume." },
  { Icon: BadgeIndianRupee, title: "Corporate Pricing", desc: "Transparent, volume-based pricing built for procurement teams and tight budgets." },
  { Icon: HeartHandshake, title: "Dedicated Account Manager", desc: "A single point of contact who owns your project from brief to final delivery." },
];

const categories = [
  { Icon: Gift, title: "Corporate Gift Sets", desc: "Curated hampers for clients & leadership." },
  { Icon: Briefcase, title: "Employee Welcome Kits", desc: "Make day-one unforgettable for new hires." },
  { Icon: Megaphone, title: "Promotional Merchandise", desc: "Branded giveaways that build recall." },
  { Icon: Crown, title: "Premium Executive Gifts", desc: "Sophisticated gifts for senior stakeholders." },
  { Icon: Pencil, title: "Office Essentials", desc: "Daily-use items that elevate workspaces." },
  { Icon: Award, title: "Custom Notebooks & Stationery", desc: "Hardcover journals, pens, planners." },
  { Icon: Laptop, title: "Tech Accessories", desc: "Power banks, earbuds, USB hubs, more." },
  { Icon: Package, title: "Event & Conference Giveaways", desc: "Memorable takeaways for delegates." },
  { Icon: ShoppingBag, title: "Festive Hampers", desc: "Diwali, New Year & seasonal hampers." },
  { Icon: Boxes, title: "Customized Bags & Drinkware", desc: "Totes, bottles, mugs — fully branded." },
];

const industries = [
  { Icon: Laptop, name: "IT Companies" },
  { Icon: Rocket, name: "Startups" },
  { Icon: Factory, name: "Manufacturing" },
  { Icon: Landmark, name: "Banking & Finance" },
  { Icon: GraduationCap, name: "Educational Institutions" },
  { Icon: Stethoscope, name: "Healthcare" },
  { Icon: HomeIcon, name: "Real Estate" },
  { Icon: Hotel, name: "Hospitality" },
];

const process = [
  { step: "01", title: "Requirement Discussion", desc: "We listen to your goals, audience and budget." },
  { step: "02", title: "Product Selection", desc: "Curated proposals matched to your brief." },
  { step: "03", title: "Branding & Customization", desc: "Mockups for logos, packaging and inserts." },
  { step: "04", title: "Approval", desc: "Final sign-off with samples where required." },
  { step: "05", title: "Production", desc: "Quality-controlled manufacturing & packaging." },
  { step: "06", title: "Delivery", desc: "On-time, pan-India dispatch with tracking." },
];

const categoryImages = {
  "Office Essentials": "https://images.unsplash.com/photo-1555212697-194d092e3b8f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHxvZmZpY2UlMjBkZXNrJTIwYWNjZXNzb3JpZXN8ZW58MHx8fHwxNzgyMzY5NTk1fDA&ixlib=rb-4.1.0&q=85",
  "Custom Notebooks & Stationery": "https://images.pexels.com/photos/12914430/pexels-photo-12914430.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "Tech Accessories": "https://images.pexels.com/photos/48753/pexels-photo-48753.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "Customized Bags & Drinkware": "https://images.pexels.com/photos/6878196/pexels-photo-6878196.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "Festive Hampers": "https://images.pexels.com/photos/31651848/pexels-photo-31651848.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  "Premium Executive Gifts": "https://images.pexels.com/photos/33202799/pexels-photo-33202799.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
};

export default function Home() {
  const navigate = useNavigate();
  useSEO({
    title: "Vistara Gifts | Premium Corporate Gifting Solutions in India",
    description: "Corporate gifting company offering customized employee welcome kits, branded merchandise, festive hampers and bulk corporate gifts. Pan India delivery, dedicated account managers, transparent pricing.",
    canonicalPath: "/",
  });

  return (
    <div data-testid="page-home">
      {/* ----------- HERO ----------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF7F1] to-white">
        <div className="absolute inset-0 grain pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-12 gap-12 items-center relative">
          <div className="lg:col-span-7 reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/5 border border-emerald-950/10 text-emerald-950 text-xs font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              Trusted by 500+ Indian businesses
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mt-6 leading-[1.05] tracking-tight">
              Premium Corporate Gifting<br/>
              <span className="italic font-medium">Solutions</span> for Modern<br/>Businesses
            </h1>
            <p className="mt-6 text-base md:text-lg text-gray-600 max-w-2xl leading-relaxed">
              Customized corporate gifts, employee welcome kits, promotional merchandise, festive hampers, and branded products designed to strengthen business relationships and elevate your brand.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                data-testid="hero-request-quote"
                size="lg"
                onClick={() => navigate("/contact?source=quote")}
                className="bg-emerald-950 hover:bg-emerald-900 text-white px-7 h-12 shadow-md"
              >
                Request a Quote <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                data-testid="hero-download-catalogue"
                size="lg"
                variant="outline"
                onClick={() => window.open(CATALOGUE_PDF_URL, "_blank", "noopener")}
                className="h-12 px-7 border-emerald-950/30 text-emerald-950 hover:bg-emerald-950 hover:text-white"
              >
                <Download className="w-4 h-4 mr-2" /> Download Catalogue
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-950" /> Quality assured</div>
              <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-emerald-950" /> Pan India delivery</div>
              <div className="flex items-center gap-2"><HeartHandshake className="w-4 h-4 text-emerald-950" /> Dedicated manager</div>
            </div>
          </div>

          <div className="lg:col-span-5 reveal" style={{ animationDelay: "120ms" }}>
            <div className="relative">
              <div className="absolute -inset-3 bg-[#D4AF37]/10 rounded-3xl blur-2xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10">
                <img src={heroImg} alt="Premium corporate gift box" className="w-full h-[520px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden md:block bg-white rounded-2xl shadow-xl border border-gray-100 p-5 w-64">
                <div className="text-[11px] uppercase tracking-widest text-gray-500">Active Clients</div>
                <div className="font-display text-3xl font-bold text-emerald-950 mt-1">500+</div>
                <div className="text-xs text-gray-500 mt-1">across IT, BFSI, manufacturing & more</div>
              </div>
              <div className="absolute -top-6 -right-2 hidden md:flex items-center gap-2 bg-emerald-950 text-white rounded-full px-4 py-2 shadow-lg">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" /> <span className="text-xs font-medium">100% Custom Branding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------- CLIENT LOGOS ----------- */}
      <ClientLogos />

      {/* ----------- WHY CHOOSE ----------- */}
      <section className="py-20 md:py-28 bg-white" data-testid="section-why-choose">        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Why Choose Us</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight">
              The corporate gifting partner businesses trust.
            </h2>
            <span className="gold-rule mt-6" />
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map(({ Icon, title, desc }, i) => (
              <Card
                key={title}
                data-testid={`why-card-${i}`}
                className="p-7 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-950/5 text-emerald-950 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-emerald-950 mt-5">{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ----------- CATEGORIES ----------- */}
      <section className="py-20 md:py-28 bg-[#FAF7F1]" data-testid="section-categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Product Categories</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight">
                A complete range, beautifully curated.
              </h2>
              <span className="gold-rule mt-6" />
            </div>
            <Link to="/contact?source=quote" data-testid="categories-cta" className="text-sm font-medium text-emerald-950 hover:text-[#D4AF37] inline-flex items-center gap-1">
              Get a custom proposal <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {categories.map(({ Icon, title, desc }, i) => {
              const img = categoryImages[title];
              return (
                <Card
                  key={title}
                  data-testid={`category-card-${i}`}
                  className="group overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
                >
                  {img ? (
                    <div className="h-44 overflow-hidden">
                      <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="h-44 bg-gradient-to-br from-emerald-950 to-emerald-900 flex items-center justify-center">
                      <Icon className="w-12 h-12 text-[#D4AF37]" strokeWidth={1.4} />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold text-emerald-950">{title}</h3>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed">{desc}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ----------- INDUSTRIES ----------- */}
      <section className="py-20 md:py-28 bg-white" data-testid="section-industries">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Industries We Serve</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight">
              Trusted across sectors.
            </h2>
            <span className="gold-rule mt-6" />
            <p className="mt-6 text-gray-600">From fast-growing startups to large enterprises and institutions, our gifting programs scale to any team size and brand voice.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map(({ Icon, name }, i) => (
              <div
                key={name}
                data-testid={`industry-${i}`}
                className="group flex items-center gap-4 p-5 rounded-xl border border-gray-100 hover:border-emerald-950/30 hover:bg-[#FAF7F1] transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-lg bg-emerald-950/5 text-emerald-950 flex items-center justify-center group-hover:bg-emerald-950 group-hover:text-[#D4AF37] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-medium text-sm text-emerald-950">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------- PROCESS ----------- */}
      <section className="py-20 md:py-28 bg-emerald-950 text-white relative overflow-hidden" data-testid="section-process">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Our Process</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 tracking-tight">
              Six refined steps from brief to delivery.
            </h2>
            <span className="gold-rule mt-6" />
          </div>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map(({ step, title, desc }, i) => (
              <div key={step} data-testid={`process-step-${i}`} className="p-7 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors">
                <div className="font-display text-3xl font-bold text-[#D4AF37]">{step}</div>
                <h3 className="font-display text-xl font-semibold mt-3">{title}</h3>
                <p className="text-sm text-white/70 mt-2 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ----------- FAQ ----------- */}
      <FAQSection />

      {/* ----------- BOTTOM CTA ----------- */}
      <section className="py-20 md:py-28 bg-[#FAF7F1]" data-testid="section-bottom-cta">        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 tracking-tight">
            Looking for Corporate Gifting Solutions?
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Let us help you create memorable gifting experiences for employees, clients, partners, and events.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button
              data-testid="bottom-cta-quote"
              size="lg"
              onClick={() => navigate("/contact?source=quote")}
              className="bg-emerald-950 hover:bg-emerald-900 text-white px-7 h-12 shadow-md"
            >
              Request Quote <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              data-testid="bottom-cta-catalogue"
              size="lg"
              variant="outline"
              onClick={() => window.open(CATALOGUE_PDF_URL, "_blank", "noopener")}
              className="h-12 px-7 border-emerald-950/30 text-emerald-950 hover:bg-emerald-950 hover:text-white"
            >
              <Download className="w-4 h-4 mr-2" /> Download Catalogue
            </Button>
          </div>
          <div className="mt-10 inline-flex items-center gap-2 text-xs text-gray-500">
            <Check className="w-4 h-4 text-emerald-950" /> No-obligation consultation · Response within 24 hours
          </div>
        </div>
      </section>
    </div>
  );
}
