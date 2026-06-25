import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "919967615796"; // +91 99676 15796 (no plus, no spaces)
const DEFAULT_MESSAGE = encodeURIComponent(
  "Hi Vistara Gifts, I'd like to discuss a corporate gifting requirement."
);

export default function WhatsAppFab() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-testid="whatsapp-fab"
      className="fixed bottom-6 left-6 z-40 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-ping" aria-hidden="true" />
      <span className="relative flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe57] text-white px-4 h-14 rounded-full shadow-xl transition-all duration-300">
        <MessageCircle className="w-6 h-6" fill="white" stroke="white" strokeWidth={0} />
        <span className="hidden sm:inline-block text-sm font-medium pr-1">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
