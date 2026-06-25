const clients = [
  { name: "Nimbus", style: "font-serif italic" },
  { name: "NORTHWIND", style: "font-mono tracking-[0.3em]" },
  { name: "Vertex", style: "font-display font-bold" },
  { name: "LUMINA", style: "font-sans font-light tracking-[0.4em]" },
  { name: "Acme & Co.", style: "font-display italic" },
  { name: "OAKRIDGE", style: "font-sans font-semibold tracking-[0.2em]" },
  { name: "Solace", style: "font-display font-bold tracking-tight" },
  { name: "MERIDIAN", style: "font-mono font-semibold tracking-[0.25em]" },
];

export default function ClientLogos() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-gray-100" data-testid="section-client-logos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">Trusted By</span>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emerald-950 mt-3 tracking-tight">
            A few of the brands we've gifted with.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-6 gap-y-10 items-center">
          {clients.map((c, i) => (
            <div
              key={c.name}
              data-testid={`client-logo-${i}`}
              className="text-center text-gray-400 hover:text-emerald-950 transition-colors duration-300 select-none"
            >
              <span className={`text-lg md:text-xl ${c.style}`}>{c.name}</span>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-gray-400">
          Logos shown are illustrative. Brand names and trademarks are property of their respective owners.
        </p>
      </div>
    </section>
  );
}
