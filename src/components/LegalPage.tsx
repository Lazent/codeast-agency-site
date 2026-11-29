import { useEffect } from "react";
import { DOCS, LEGAL, type LegalDoc } from "../lib/legal";
import { nb } from "../lib/typo";

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  useEffect(() => {
    document.title = `${doc.title} | CODEAST`;
    window.scrollTo(0, 0);
  }, [doc]);

  const resetCookies = () => {
    try {
      localStorage.removeItem(LEGAL.consentKey);
    } catch {
      /* tryb prywatny */
    }
    window.location.href = "/";
  };

  return (
    <div className="relative min-h-screen text-white font-inter">
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none noise-layer">
        <div className="absolute inset-0 bg-tech-grid opacity-50" />
        <div className="absolute -top-40 left-[10%] w-[800px] h-[600px] bg-accent-primary/10 blur-[160px] rounded-full" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="/" className="font-space font-bold text-xl bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            CODEAST
          </a>
          <a href="/" className="font-mono text-sm text-gray-300 hover:text-white">
            ← strona główna
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <p className="font-mono text-sm text-accent-primary mb-4">
          [ wersja {LEGAL.version} · obowiązuje od {LEGAL.updated} ]
        </p>
        <h1 className="h-section mb-6">{doc.title}</h1>
        <p className="body muted measure mb-14">{nb(doc.intro)}</p>

        {doc.blocks.map((b) => (
          <section key={b.h} className="mb-12">
            <h2 className="font-space font-bold text-2xl mb-4">{b.h}</h2>
            {b.p?.map((t, i) => (
              <p key={i} className="body mb-4 measure">
                {nb(t)}
              </p>
            ))}
            {b.ol && (
              <ol className="list-decimal pl-6 space-y-3 body measure marker:text-accent-primary">
                {b.ol.map((t, i) => (
                  <li key={i}>{nb(t)}</li>
                ))}
              </ol>
            )}
            {b.ul && (
              <ul className="list-disc pl-6 space-y-2 body measure marker:text-accent-primary">
                {b.ul.map((t, i) => (
                  <li key={i}>{nb(t)}</li>
                ))}
              </ul>
            )}
            {b.table && (
              <div className="overflow-x-auto rounded-2xl border border-white/10 mt-2">
                <table className="w-full text-left text-sm md:text-base">
                  <thead className="bg-white/5 font-mono text-gray-300">
                    <tr>
                      {b.table[0].map((c) => (
                        <th key={c} className="p-4 font-medium align-top">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    {b.table.slice(1).map((row, i) => (
                      <tr key={i} className="border-t border-white/10">
                        {row.map((c, j) => (
                          <td key={j} className="p-4 align-top leading-relaxed">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {b.resetCookies && (
              <button
                onClick={resetCookies}
                className="mt-4 px-6 py-3 rounded-xl bg-white text-black font-space font-bold hover:bg-accent-primary hover:text-white transition-colors"
              >
                Zmień ustawienia cookies
              </button>
            )}
          </section>
        ))}

        <nav aria-label="Inne dokumenty" className="mt-16 pt-8 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
          {DOCS.filter((d) => d.slug !== doc.slug).map((d) => (
            <a key={d.slug} href={d.path} className="text-violet-300 hover:text-white">
              {d.short}
            </a>
          ))}
          <a href={`mailto:${LEGAL.email}`} className="text-gray-400 hover:text-white">
            {LEGAL.email}
          </a>
        </nav>
      </main>
    </div>
  );
}