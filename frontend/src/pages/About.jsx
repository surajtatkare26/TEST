import { Link } from "react-router-dom";
import { ShieldCheck, Sparkles, Trophy, Heart, Handshake, Zap, Users, Award, Truck, BadgeCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import useSEO from "@/hooks/useSEO";

const aboutImage = "https://images.unsplash.com/photo-1686100511433-4691a531af33?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2V8ZW58MHx8fHwxNzgyMzY5NTk1fDA&ixlib=rb-4.1.0&q=85";

const values = [
  { Icon: ShieldCheck, title: "Quality", desc: "Every product is sourced and inspected for premium finish." },
  { Icon: Sparkles, title: "Innovation", desc: "Fresh ideas in gifting, packaging and personalization." },
  { Icon: BadgeCheck, title: "Reliability", desc: "On-time, on-spec delivery — every single order." },
  { Icon: Heart, title: "Customer Satisfaction", desc: "We measure success by your team's reaction, not our margin." },
  { Icon: Handshake, title: "Integrity", desc: "Transparent pricing, honest timelines, no hidden costs." },
];

const trust = [
  { Icon: Award, title: "High Quality Products" },
  { Icon: Zap, title: "Competitive Pricing" },
  { Icon: Truck, title: "Fast Turnaround" },
  { Icon: Sparkles, title: "Custom Branding Expertise" },
  { Icon: ShieldCheck, title: "Reliable Delivery Network" },
  { Icon: Users, title: "Dedicated Customer Support" },
];

export default function About() {
  useSEO({
    title: "About Vistara Gifts | Trusted Corporate Gifting Company India",
    description: "Vistara Gifts is a trusted B2B corporate gifting partner offering premium customized gifts, employee welcome kits and branded merchandise. Quality, innovation, reliability — pan India.",
    canonicalPath: "/about",
  });
  return (
    <div data-testid="page-about">
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-[#FAF7F1] to-white pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">About Vistara Gifts</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mt-4 leading-[1.05] tracking-tight">
              Crafting memorable<br /><span className="italic font-medium">corporate moments</span>.
            </h1>
            <span className="gold-rule mt-6" />
            <p className="mt-6 text-gray-600 leading-relaxed text-base md:text-lg">
              Vistara Gifts is a trusted corporate gifting partner dedicated to helping businesses create lasting impressions through high-quality customized gifting solutions.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We offer a wide range of products including employee welcome kits, promotional merchandise, executive gifts, stationery, drinkware, technology accessories, festive hampers, and branded corporate gifts.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our mission is to deliver premium products, exceptional service, and seamless gifting experiences that strengthen professional relationships and enhance brand visibility.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-3 bg-[#D4AF37]/10 rounded-3xl blur-2xl" />
              <img src={aboutImage} alt="Corporate office" className="relative rounded-3xl shadow-xl border border-emerald-950/10 w-full h-[460px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision + Mission */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <Card data-testid="about-vision" className="p-10 border border-gray-100 bg-[#FAF7F1] hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.22em] text-emerald-950 font-semibold">Vision</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-emerald-950 mt-4 leading-tight">
              To become one of India's most trusted and innovative corporate gifting companies.
            </h3>
          </Card>
          <Card data-testid="about-mission" className="p-10 border border-gray-100 bg-emerald-950 text-white hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Mission</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-bold mt-4 leading-tight">
              To provide businesses with premium gifting solutions that create meaningful connections and elevate brand value.
            </h3>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-[#FAF7F1]" data-testid="about-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Core Values</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight">What we stand for.</h2>
            <span className="gold-rule mt-6" />
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map(({ Icon, title, desc }, i) => (
              <Card key={title} data-testid={`value-${i}`} className="p-6 bg-white border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-emerald-950/5 text-emerald-950 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-emerald-950 mt-4">{title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust */}
      <section className="py-16 md:py-24 bg-white" data-testid="about-trust">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Why Clients Trust Us</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 mt-3 tracking-tight">Built on results, not promises.</h2>
            <span className="gold-rule mt-6" />
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trust.map(({ Icon, title }, i) => (
              <div key={title} data-testid={`trust-${i}`} className="flex items-center gap-4 p-6 border border-gray-100 rounded-xl hover:border-emerald-950/30 hover:bg-[#FAF7F1] transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-950 text-[#D4AF37] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display text-lg font-semibold text-emerald-950">{title}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-10 md:p-14 rounded-2xl bg-emerald-950 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold">Ready to plan your next gifting program?</h3>
              <p className="mt-2 text-white/70">Share your brief — we'll respond within 24 hours.</p>
            </div>
            <Link to="/contact?source=quote">
              <Button data-testid="about-cta-quote" size="lg" className="bg-[#D4AF37] hover:bg-[#C5A030] text-emerald-950 h-12 px-7 font-semibold">
                Request a Quote <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
