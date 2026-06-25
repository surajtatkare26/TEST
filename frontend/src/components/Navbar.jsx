import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATALOGUE_PDF_URL } from "@/lib/api";

const links = [
  { to: "/", label: "Home", testId: "nav-home" },
  { to: "/about", label: "About Us", testId: "nav-about" },
  { to: "/contact", label: "Contact", testId: "nav-contact" },
  { to: "/privacy-policy", label: "Privacy Policy", testId: "nav-privacy" },
  { to: "/terms-and-conditions", label: "Terms & Conditions", testId: "nav-terms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-gray-200"
          : "bg-white/70 backdrop-blur-md border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" data-testid="nav-logo" className="flex items-center gap-3 group">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-emerald-950 text-[#D4AF37] font-display text-xl font-bold shadow-sm group-hover:scale-105 transition-transform">
            V
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg md:text-xl font-bold text-emerald-950 tracking-tight">
              Vistara Gifts
            </div>
            <div className="text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Corporate Gifting
            </div>
          </div>
        </Link>

        {/* Desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={l.testId}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "text-emerald-950"
                    : "text-gray-600 hover:text-emerald-950"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Button
            data-testid="nav-download-catalogue"
            variant="outline"
            className="border-emerald-950/20 text-emerald-950 hover:bg-emerald-950 hover:text-white hover:border-emerald-950 transition-all"
            onClick={() => window.open(CATALOGUE_PDF_URL, "_blank", "noopener")}
          >
            <Download className="w-4 h-4 mr-2" />
            Download Catalogue
          </Button>
          <Button
            data-testid="nav-request-quote"
            className="bg-emerald-950 hover:bg-emerald-900 text-white shadow-sm"
            onClick={() => navigate("/contact?source=quote")}
          >
            Request a Quote
          </Button>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          className="lg:hidden p-2 rounded-md text-emerald-950"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile */}
      {open && (
        <div data-testid="nav-mobile-menu" className="lg:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                data-testid={`mobile-${l.testId}`}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-sm font-medium ${
                    isActive ? "bg-gray-50 text-emerald-950" : "text-gray-700"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="flex flex-col gap-2 pt-3 mt-2 border-t border-gray-100">
              <Button
                data-testid="mobile-download-catalogue"
                variant="outline"
                className="border-emerald-950/20 text-emerald-950"
                onClick={() => {
                  window.open(CATALOGUE_PDF_URL, "_blank", "noopener");
                  setOpen(false);
                }}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Catalogue
              </Button>
              <Button
                data-testid="mobile-request-quote"
                className="bg-emerald-950 hover:bg-emerald-900 text-white"
                onClick={() => {
                  navigate("/contact?source=quote");
                  setOpen(false);
                }}
              >
                Request a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
