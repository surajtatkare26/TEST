export default function LegalLayout({ eyebrow, title, subtitle, lastUpdated, sections, testId }) {
  return (
    <div data-testid={testId}>
      <section className="bg-gradient-to-b from-[#FAF7F1] to-white pt-20 pb-12 md:pt-28 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">{eyebrow}</span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-emerald-950 mt-4 tracking-tight">{title}</h1>
          {subtitle && <p className="mt-6 text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
          {lastUpdated && <p className="mt-4 text-xs uppercase tracking-widest text-gray-500">Last updated · {lastUpdated}</p>}
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <aside className="hidden lg:block lg:col-span-4">
            <div className="sticky top-28 p-6 border border-gray-100 rounded-xl bg-[#FAF7F1]">
              <div className="text-xs uppercase tracking-widest text-emerald-950 font-semibold mb-3">On this page</div>
              <ul className="space-y-2 text-sm">
                {sections.map((s, i) => (
                  <li key={i}>
                    <a href={`#section-${i}`} className="text-gray-600 hover:text-emerald-950 transition-colors">{s.heading}</a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
          <article className="lg:col-span-8 space-y-10">
            {sections.map((s, i) => (
              <section key={i} id={`section-${i}`} data-testid={`${testId}-section-${i}`}>
                <h2 className="font-display text-2xl md:text-3xl font-semibold text-emerald-950">{s.heading}</h2>
                <div className="prose prose-sm md:prose-base mt-4 max-w-none text-gray-700 leading-relaxed [&_a]:text-emerald-950 [&_a]:underline [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mt-3 [&_li]:mt-1.5">
                  {s.body}
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </div>
  );
}
