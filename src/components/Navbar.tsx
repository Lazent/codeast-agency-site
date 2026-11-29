import { useEffect, useRef, useState } from "react";
import { CONTENT } from "../lib/content";

/**
 * Nawigacja w stylu "command dock":
 *  - xl+ : pływający dock na dole ekranu + logo w lewym górnym rogu,
 *  - <xl : kompaktowy pasek u góry z menu,
 *  - cienki pasek postępu scrolla na samej górze (spójny z wyglądem dashboardu),
 *  - scrollspy: podświetla sekcję, w której aktualnie jesteś.
 * Aby przenieść dock na górę: zamień na desktopie "bottom-6" na "top-6".
 */
export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = [...CONTENT.nav.map((n) => n.href.slice(1)), "kontakt"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));

    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (progress.current) progress.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
      if (h.scrollTop < 240) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const cta = CONTENT.hero.cta;
  const logo =
    "font-space font-bold text-xl tracking-tight bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent";

  return (
    <>
      {/* pasek postępu */}
      <div
        ref={progress}
        aria-hidden
        className="fixed top-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-accent-primary to-accent-secondary z-[110]"
        style={{ transform: "scaleX(0)" }}
      />

      {/* DESKTOP: logo */}
      <a href="#top" aria-label="CODEAST, początek strony" className="hidden xl:flex fixed top-6 left-8 z-[100] glass rounded-xl px-5 py-2.5">
        <span className={logo}>{CONTENT.brand}</span>
      </a>

      {/* DESKTOP: dock */}
      <nav
        aria-label="Nawigacja główna"
        className="hidden xl:flex fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] items-center gap-1 p-1.5 rounded-2xl glass shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
      >
        {CONTENT.nav.map((n) => {
          const on = active === n.href.slice(1);
          return (
            <a
              key={n.href}
              href={n.href}
              aria-current={on ? "true" : undefined}
              className={`px-4 py-2.5 rounded-xl font-space font-medium text-sm transition-colors ${
                on ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {n.label}
            </a>
          );
        })}
        <span aria-hidden className="w-px h-6 bg-white/10 mx-1" />
        <a
          href={cta.href}
          className="px-5 py-2.5 rounded-xl bg-accent-primary text-white font-space font-bold text-sm hover:bg-white hover:text-black transition-colors shadow-[0_0_18px_rgba(139,92,246,0.35)]"
        >
          {cta.label}
        </a>
      </nav>

      {/* MOBILE / TABLET */}
      <div className="xl:hidden fixed top-3 inset-x-3 z-[100]">
        <div className="glass rounded-2xl h-14 px-4 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
          <a href="#top" className={logo} onClick={() => setOpen(false)}>
            {CONTENT.brand}
          </a>
          <div className="flex items-center gap-2">
            <a href={cta.href} className="px-4 py-2 rounded-xl bg-accent-primary text-white font-space font-bold text-sm">
              {cta.label}
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Zamknij menu" : "Otwórz menu"}
              className="w-10 h-10 rounded-xl border border-white/15 flex flex-col items-center justify-center gap-1.5"
            >
              <span className={`block w-5 h-0.5 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="glass rounded-2xl mt-2 p-2 bg-[#0c0c0f]/95">
            {CONTENT.nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-3.5 rounded-xl font-space font-medium text-lg ${
                    active === n.href.slice(1) ? "bg-white/10 text-white" : "text-gray-300"
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}