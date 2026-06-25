import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { submitContact } from "@/lib/api";

const initialForm = {
  full_name: "",
  company_name: "",
  email: "",
  phone: "",
  requirement_details: "",
};

export default function Contact() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const source = params.get("source") === "quote" ? "quote" : "contact";

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (source === "quote") {
      const el = document.getElementById("contact-form");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    }
  }, [source]);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim() || form.full_name.trim().length < 2) e.full_name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) e.phone = "Please enter a valid phone number.";
    if (!form.requirement_details.trim() || form.requirement_details.trim().length < 10) e.requirement_details = "Please share a few details (min 10 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onChange = (k) => (ev) => setForm((f) => ({ ...f, [k]: ev.target.value }));

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await submitContact({ ...form, source });
      setSuccess(true);
      setForm(initialForm);
      toast.success("Thank you! Our team will reach out within 24 hours.");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="page-contact">
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FAF7F1] to-white pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Contact Us</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mt-4 tracking-tight">
            Let's discuss your<br /><span className="italic font-medium">corporate gifting</span> requirements.
          </h1>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Share your brief — our team will craft a tailored proposal with curated products, branding mockups and pricing within 24 hours.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3" id="contact-form">
            <Card className="p-8 md:p-10 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                  {source === "quote" ? "Quote Request" : "Get In Touch"}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-emerald-950">
                Tell us about your project
              </h2>
              <p className="text-sm text-gray-500 mt-2">All fields marked with * are required.</p>

              {success ? (
                <div data-testid="contact-success" className="mt-8 p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 mt-0.5" />
                    <div>
                      <div className="font-semibold">Thank you for reaching out!</div>
                      <p className="text-sm mt-1 text-emerald-800/80">Our account team will respond within 24 hours with a curated proposal.</p>
                      <Button
                        data-testid="contact-send-another"
                        variant="outline"
                        className="mt-4 border-emerald-700 text-emerald-900 hover:bg-emerald-700 hover:text-white"
                        onClick={() => setSuccess(false)}
                      >
                        Send another enquiry
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="full_name" className="text-emerald-950 font-medium">Full Name *</Label>
                      <Input
                        id="full_name"
                        data-testid="contact-input-name"
                        value={form.full_name}
                        onChange={onChange("full_name")}
                        placeholder="Aarav Mehta"
                        className="mt-2 h-11 border-gray-300 focus-visible:ring-emerald-950"
                      />
                      {errors.full_name && <p className="text-xs text-red-600 mt-1.5">{errors.full_name}</p>}
                    </div>
                    <div>
                      <Label htmlFor="company_name" className="text-emerald-950 font-medium">Company Name</Label>
                      <Input
                        id="company_name"
                        data-testid="contact-input-company"
                        value={form.company_name}
                        onChange={onChange("company_name")}
                        placeholder="Acme Pvt. Ltd."
                        className="mt-2 h-11 border-gray-300 focus-visible:ring-emerald-950"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="email" className="text-emerald-950 font-medium">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        data-testid="contact-input-email"
                        value={form.email}
                        onChange={onChange("email")}
                        placeholder="aarav@acme.com"
                        className="mt-2 h-11 border-gray-300 focus-visible:ring-emerald-950"
                      />
                      {errors.email && <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>}
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-emerald-950 font-medium">Phone Number *</Label>
                      <Input
                        id="phone"
                        data-testid="contact-input-phone"
                        value={form.phone}
                        onChange={onChange("phone")}
                        placeholder="+91 98765 43210"
                        className="mt-2 h-11 border-gray-300 focus-visible:ring-emerald-950"
                      />
                      {errors.phone && <p className="text-xs text-red-600 mt-1.5">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="requirement_details" className="text-emerald-950 font-medium">Requirement Details *</Label>
                    <Textarea
                      id="requirement_details"
                      data-testid="contact-input-details"
                      value={form.requirement_details}
                      onChange={onChange("requirement_details")}
                      placeholder="E.g., 150 employee welcome kits with notebook, bottle, lanyard and customized box. Delivery to Mumbai by 25th of next month."
                      rows={6}
                      className="mt-2 border-gray-300 focus-visible:ring-emerald-950"
                    />
                    {errors.requirement_details && <p className="text-xs text-red-600 mt-1.5">{errors.requirement_details}</p>}
                  </div>
                  <Button
                    type="submit"
                    data-testid="contact-submit"
                    disabled={submitting}
                    className="w-full md:w-auto bg-emerald-950 hover:bg-emerald-900 text-white h-12 px-7 shadow-md"
                  >
                    {submitting ? "Sending..." : (<>Submit <Send className="w-4 h-4 ml-2" /></>)}
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Info */}
          <div className="lg:col-span-2 space-y-5">
            <Card data-testid="contact-info-card" className="p-7 border border-gray-100 bg-emerald-950 text-white">
              <h3 className="font-display text-xl font-semibold">Contact Information</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/60">Phone</div>
                    <a href="tel:+919876543210" className="hover:text-[#D4AF37]">+91 98765 43210</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/60">Email</div>
                    <a href="mailto:info@vistaragifts.com" className="hover:text-[#D4AF37]">info@vistaragifts.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] mt-0.5" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/60">Address</div>
                    204, Lotus Corporate Park,<br />Western Express Highway,<br />Goregaon East, Mumbai 400063
                  </div>
                </li>
              </ul>
            </Card>

            <Card data-testid="contact-hours-card" className="p-7 border border-gray-100">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-emerald-950" />
                <h3 className="font-display text-xl font-semibold text-emerald-950">Business Hours</h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex justify-between text-gray-700"><span>Monday – Saturday</span><span className="font-medium text-emerald-950">9:00 AM – 7:00 PM</span></li>
                <li className="flex justify-between text-gray-700"><span>Sunday</span><span className="text-gray-400">Closed</span></li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-20 bg-white" data-testid="contact-map-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="Vistara Gifts location"
              src="https://www.google.com/maps?q=Goregaon+East,+Mumbai&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="contact-map"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
