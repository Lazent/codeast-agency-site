import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CONTENT } from "../lib/content";
import { nb } from "../lib/typo";
import HeroVisual from "./HeroVisual";
import { sendContact, ContactError } from "../lib/sendContact";

// Ustaw na false, dopóki case studies zawierają placeholdery [X%]
const SHOW_CASE_STUDIES = true;

/* ───────── helpers ───────── */

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.visible = "true";
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Section({
  id, label, heading, intro, band, children,
}: { id: string; label: string; heading: string; intro?: string; band?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`py-24 md:py-32 ${band ? "bg-white/[0.025] border-y border-white/5" : ""}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <Reveal className="mb-14 max-w-4xl">
          <p className="font-mono text-sm text-accent-primary mb-4">[ {label.toLocaleLowerCase("pl")} ]</p>
          <h2 className="h-section">{nb(heading)}</h2>
          {intro && <p className="body muted measure mt-5">{nb(intro)}</p>}
        </Reveal>
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="px-3 py-1 rounded-md border border-white/10 bg-white/5 font-mono text-[13px] text-gray-300">{children}</span>
);

const splitCompany = (c: string) => {
  const m = c.match(/^(.*?)\s*\((.+)\)$/);
  return m ? { name: m[1], country: m[2] } : { name: c, country: "" };
};

const inputCls =
  "w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-gray-600 focus:outline-none focus:border-accent-primary";
const labelCls = "block text-sm text-gray-300 mb-2";

/* ───────── page ───────── */

export default function Experience() {
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [consent, setConsent] = useState<"all" | "necessary" | null>("necessary");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedAt = useRef(Date.now());

  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("codeast_cookies");
      setConsent(saved === "all" || saved === "necessary" ? saved : null);
    } catch {
      setConsent(null);
    }
  }, []);

  const saveConsent = (v: "all" | "necessary") => {
    try {
      localStorage.setItem("codeast_cookies", v);
    } catch {
      /* tryb prywatny */
    }
    setConsent(v);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    if (data.website) return setFormStatus("success"); // honeypot
    if (Date.now() - startedAt.current < 3000) return setFormStatus("success"); // zbyt szybko: bot
    setFormStatus("submitting");
    setErrorMsg(null);
    try {
      await sendContact(data);
      setFormStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof ContactError && err.userMessage ? err.userMessage : form.error);
      setFormStatus("error");
    }
  };

  const { hero, headings: hd, trustedBy, services, comparison, process, security, caseStudies, engagement, techStack, faq, form, footer } = CONTENT;
  const srv = services.items[activeService];

  return (
    <div className="relative text-white font-inter">
      {/* TŁO: statyczne, bez animowanych cząstek */}
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none noise-layer">
        <div className="absolute inset-0 bg-tech-grid opacity-60" />
        <div className="absolute -top-40 left-[10%] w-[900px] h-[700px] bg-accent-primary/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 -right-[15%] w-[700px] h-[600px] bg-accent-secondary/[0.06] blur-[140px] rounded-full" />
      </div>

      <main id="top" className="relative z-10">
        {/* ═════════ HERO ═════════ */}
        <section className="pt-36 md:pt-44 pb-0">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-3 mb-8 px-4 py-1.5 rounded-full border border-accent-primary/40 bg-accent-primary/10 font-mono text-sm text-violet-200">
                  <span className="w-2 h-2 rounded-full bg-accent-primary dot-pulse" />
                  {hero.badge}
                </div>
                <h1 className="h-display text-chrome mb-8">{nb(hero.headline)}</h1>
                <p className="body-lg measure mb-5">{nb(hero.slogan)}</p>
                <p className="body muted measure mb-10">{nb(hero.subline)}</p>
                <div className="flex flex-wrap gap-4 mb-4">
                  <a
                    href={hero.cta.href}
                    className="inline-flex items-center py-4 px-9 rounded-2xl bg-white text-black font-space font-bold text-lg transition-colors hover:bg-accent-primary hover:text-white shadow-[0_0_30px_rgba(255,255,255,0.12)]"
                  >
                    {hero.cta.label}
                  </a>
                  <a
                    href={hero.secondaryCta.href}
                    className="py-4 px-9 rounded-2xl border border-white/20 font-space font-bold text-lg text-gray-100 hover:border-accent-primary/70 transition-colors"
                  >
                    {hero.secondaryCta.label}
                  </a>
                </div>
                <p className="text-sm text-gray-400">{hero.cta.micro}</p>
              </div>

              <div className="hidden md:block">
                <HeroVisual />
              </div>
            </div>

            {/* Pasek "odczytów": zobowiązania, nie wymyślone statystyki */}
            <dl className="grid grid-cols-2 lg:grid-cols-4 mt-20 md:mt-24 border-t border-white/10">
              {hero.highlights.map((h, i) => (
                <div key={h.label} className={`py-8 pr-6 ${i > 0 ? "lg:pl-8 lg:border-l border-white/10" : ""}`}>
                  <dt className="font-space font-bold text-3xl md:text-4xl tracking-tight">{h.value}</dt>
                  <dd className="text-sm md:text-base text-gray-400 mt-2 leading-snug max-w-[24ch]">{nb(h.label)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ═════════ ZAUFALI NAM ═════════ */}
        <Section id="klienci" label={trustedBy.title} heading={hd.trustedBy} intro={trustedBy.subtitle}>
          <div className="grid grid-cols-2 md:grid-cols-4 border-y border-white/10">
            {trustedBy.companies.map((c, i) => {
              const { name, country } = splitCompany(c);
              return (
                <div key={c} className={`py-10 px-6 ${i > 0 ? "md:border-l border-white/10" : ""}`}>
                  <p className="font-space font-bold text-2xl md:text-3xl text-white/75">{name}</p>
                  <p className="font-mono text-sm text-gray-500 mt-1">{country}</p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap gap-2 mt-8">
            {trustedBy.sectors.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          <p className="text-sm text-gray-500 mt-4">{trustedBy.disclaimer}</p>
        </Section>

        {/* ═════════ KOMPETENCJE ═════════ */}
        <Section id="kompetencje" band label={services.title} heading={hd.services} intro={services.intro}>
          <div className="grid lg:grid-cols-[340px_1fr] gap-8">
            <div role="tablist" aria-label="Kompetencje" className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {services.items.map((s, i) => {
                const on = i === activeService;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    id={`tab-${s.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${s.id}`}
                    onClick={() => setActiveService(i)}
                    className={`shrink-0 text-left px-5 py-5 rounded-xl border-l-2 transition-colors ${
                      on
                        ? "bg-accent-primary/10 border-accent-primary text-white"
                        : "border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="block font-mono text-xs mb-1 text-accent-primary">{s.id}</span>
                    <span className="font-space font-bold text-lg">{s.name}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`panel-${srv.id}`}
              aria-labelledby={`tab-${srv.id}`}
              className="glass rounded-3xl p-8 md:p-12"
            >
              <h3 className="font-space font-bold text-3xl md:text-4xl tracking-tight mb-4">{srv.name}</h3>
              <p className="font-space text-xl text-violet-300 mb-10 measure">{nb(srv.tagline)}</p>
              <div className="space-y-6 body measure">
                {srv.paragraphs.map((p, i) => (
                  <p key={i}>{nb(p)}</p>
                ))}
              </div>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-10 pt-8 border-t border-white/10">
                {srv.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-base text-gray-200">
                    <span className="text-accent-primary">✓</span>
                    {nb(c)}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-8">
                {srv.stack.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* ═════════ PORÓWNANIE ═════════ */}
        <Section id="porownanie" label={comparison.title} heading={hd.comparison} intro={comparison.intro}>
          <div className="rounded-3xl border border-white/10 overflow-hidden bg-[#0c0c0f]">
            <div className="hidden md:grid grid-cols-[210px_1fr_1fr] font-mono text-sm">
              <div />
              <div className="p-6 text-violet-200 bg-accent-primary/15">{comparison.labels.us}</div>
              <div className="p-6 text-gray-400">{comparison.labels.them}</div>
            </div>
            {comparison.items.map((it) => (
              <div key={it.title} className="grid md:grid-cols-[210px_1fr_1fr] border-t border-white/10">
                <div className="px-6 pt-6 md:py-6 font-space font-bold text-lg">{it.title}</div>
                <div className="p-6 md:bg-accent-primary/[0.07] flex gap-3 text-base text-gray-100 leading-relaxed">
                  <span className="text-accent-primary">✓</span>
                  <span>
                    <span className="md:hidden block font-mono text-xs text-violet-300 mb-1">{comparison.labels.us}</span>
                    {nb(it.us)}
                  </span>
                </div>
                <div className="p-6 flex gap-3 text-base text-gray-400 leading-relaxed">
                  <span className="text-red-400/70">✕</span>
                  <span>
                    <span className="md:hidden block font-mono text-xs text-gray-500 mb-1">{comparison.labels.them}</span>
                    {nb(it.them)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="body muted measure mt-8">{nb(comparison.hybridNote)}</p>
        </Section>

        {/* ═════════ PROCES ═════════ */}
        <Section id="proces" band label={process.title} heading={hd.process} intro={process.intro}>
          <ol className="grid lg:grid-cols-3 gap-6">
            {process.steps.map((s) => (
              <li key={s.num} className="glass rounded-3xl p-8 flex flex-col">
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-3 h-3 rounded-full bg-accent-primary shadow-[0_0_14px_#8B5CF6]" />
                  <span className="h-px flex-1 bg-gradient-to-r from-accent-primary/70 to-transparent" />
                  <span className="font-mono text-sm text-gray-400">{s.duration}</span>
                </div>
                <p className="font-space font-bold text-6xl text-white/10 leading-none mb-2">{s.num}</p>
                <h3 className="font-space font-bold text-2xl mb-3">{s.name}</h3>
                <p className="text-lg text-gray-100 mb-3">{nb(s.desc)}</p>
                <p className="text-base text-gray-400 leading-relaxed mb-6">{nb(s.details)}</p>
                <ul className="space-y-2 mb-6">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-3 text-base text-gray-300">
                      <span className="text-accent-primary">▸</span>
                      {nb(d)}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-gray-400 mt-auto pt-5 border-t border-white/10">
                  <span className="text-gray-200 font-semibold">Twoja rola: </span>
                  {s.yourRole}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-6 p-7 rounded-2xl border border-accent-primary/30 bg-accent-primary/[0.06] max-w-3xl">
            <h3 className="font-space font-bold text-xl mb-2">{process.afterLaunch.title}</h3>
            <p className="body">{nb(process.afterLaunch.desc)}</p>
          </div>
        </Section>

        {/* ═════════ BEZPIECZEŃSTWO ═════════ */}
        <Section id="bezpieczenstwo" label={security.title} heading={hd.security} intro={security.intro}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {security.items.map((it) => (
              <div key={it.name} className="p-7 rounded-2xl bg-[#0c0c0f] border border-white/10 border-l-2 border-l-accent-primary">
                <h3 className="font-space font-bold text-xl mb-3">{it.name}</h3>
                <p className="text-base text-gray-400 leading-relaxed">{nb(it.desc)}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-10">
            {security.badges.map((b) => (
              <Chip key={b}>{b}</Chip>
            ))}
          </div>
          <p className="text-base text-gray-400 mt-4">{security.note}</p>
        </Section>

        {/* ═════════ CASE STUDIES ═════════ */}
        {SHOW_CASE_STUDIES && (
          <Section id="case-studies" band label={caseStudies.title} heading={hd.caseStudies} intro={caseStudies.intro}>
            <div className="grid lg:grid-cols-3 gap-6">
              {caseStudies.items.map((c) => (
                <article key={c.title} className="glass rounded-3xl p-8 flex flex-col">
                  <p className="font-mono text-sm text-violet-300 mb-4">
                    {c.client} · {c.industry}
                  </p>
                  <h3 className="font-space font-bold text-2xl leading-snug mb-5">{nb(c.title)}</h3>
                  <p className="text-base text-gray-400 leading-relaxed mb-3">
                    <span className="text-gray-100 font-semibold">Wyzwanie. </span>
                    {nb(c.challenge)}
                  </p>
                  <p className="text-base text-gray-400 leading-relaxed mb-8">
                    <span className="text-gray-100 font-semibold">Rozwiązanie. </span>
                    {nb(c.solution)}
                  </p>
                  <dl className="grid grid-cols-3 gap-3 mt-auto pt-6 border-t border-white/10 mb-6">
                    {c.results.map((r) => (
                      <div key={r.label}>
                        <dt className="font-space font-bold text-2xl text-chrome">{r.value}</dt>
                        <dd className="text-xs text-gray-400 leading-snug mt-1">{r.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-wrap gap-2">
                    {c.stack.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}

        {/* ═════════ MODELE WSPÓŁPRACY ═════════ */}
        <Section id="wspolpraca" label={engagement.title} heading={hd.engagement} intro={engagement.intro}>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {engagement.items.map((e) => (
              <div key={e.name} className="p-7 rounded-2xl bg-[#0c0c0f] border border-white/10">
                <h3 className="font-space font-bold text-xl mb-1">{e.name}</h3>
                <p className="font-mono text-sm text-violet-300 mb-4">{e.for}</p>
                <p className="text-base text-gray-400 leading-relaxed">{nb(e.desc)}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ═════════ STACK ═════════ */}
        <Section id="stack" band label={techStack.title} heading={hd.techStack} intro={techStack.intro}>
          <div className="border-t border-white/10">
            {techStack.groups.map((g) => (
              <div key={g.name} className="grid md:grid-cols-[220px_1fr] gap-4 py-6 border-b border-white/10">
                <h3 className="font-space font-bold text-lg">{g.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ═════════ FAQ ═════════ */}
        <Section id="faq" label={faq.title} heading={hd.faq}>
          <div className="max-w-4xl border-t border-white/10">
            {faq.questions.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className="border-b border-white/10">
                  <h3>
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-${i}`}
                      className="w-full py-6 text-left flex items-center justify-between gap-6 font-space font-bold text-lg md:text-xl text-gray-100 hover:text-white"
                    >
                      {nb(f.q)}
                      <span aria-hidden className={`shrink-0 font-mono text-accent-primary text-2xl transition-transform ${open ? "rotate-45" : ""}`}>
                        +
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-${i}`} role="region" hidden={!open} className="pb-7 body measure">
                    {nb(f.a)}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* ═════════ KONTAKT ═════════ */}
        <section id="kontakt" className="py-24 md:py-32 bg-white/[0.025] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[0.8fr_1.2fr] gap-14">
            <Reveal>
              <p className="font-mono text-sm text-accent-primary mb-4">[ {form.title.toLocaleLowerCase("pl")} ]</p>
              <h2 className="h-section mb-6">{nb(hd.form)}</h2>
              <p className="body muted measure mb-8">{nb(form.intro)}</p>
              <ul className="space-y-3 mb-10">
                {form.reassurance.map((r) => (
                  <li key={r} className="flex gap-3 text-base text-gray-200">
                    <span className="text-accent-primary">✓</span>
                    {r}
                  </li>
                ))}
              </ul>
              <a href={`mailto:${footer.email}`} className="font-mono text-violet-300 hover:text-white">
                {footer.email}
              </a>
            </Reveal>

            <Reveal>
              <div className="glass rounded-3xl p-8 md:p-10 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
                {formStatus === "success" ? (
                  <div role="status" className="text-center py-16">
                    <div className="inline-block px-4 py-3 bg-green-500/20 text-green-400 rounded-full mb-5">✓</div>
                    <p className="font-space text-2xl max-w-md mx-auto">{form.success}</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="f-name" className={labelCls}>{form.fields.name.label} *</label>
                        <input id="f-name" name="name" required autoComplete="name" placeholder={form.fields.name.placeholder} className={inputCls} />
                      </div>
                      <div>
                        <label htmlFor="f-company" className={labelCls}>{form.fields.company.label}</label>
                        <input id="f-company" name="company" autoComplete="organization" placeholder={form.fields.company.placeholder} className={inputCls} />
                      </div>
                      <div>
                        <label htmlFor="f-email" className={labelCls}>{form.fields.email.label} *</label>
                        <input id="f-email" name="email" type="email" required autoComplete="email" placeholder={form.fields.email.placeholder} className={inputCls} />
                      </div>
                      <div>
                        <label htmlFor="f-phone" className={labelCls}>{form.fields.phone.label}</label>
                        <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder={form.fields.phone.placeholder} className={inputCls} />
                      </div>
                      {(
                        [
                          ["f-type", "projectType", form.fields.projectType.label, form.projectTypes],
                          ["f-budget", "budget", form.fields.budget.label, form.budgets],
                        ] as const
                      ).map(([id, name, label, opts]) => (
                        <div key={id}>
                          <label htmlFor={id} className={labelCls}>{label}</label>
                          <select id={id} name={name} className={`${inputCls} appearance-none`}>
                            {opts.map((o) => (
                              <option key={o} value={o} className="bg-[#121214]">{o}</option>
                            ))}
                          </select>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label htmlFor="f-timeline" className={labelCls}>{form.fields.timeline.label}</label>
                      <select id="f-timeline" name="timeline" className={`${inputCls} appearance-none`}>
                        {form.timelines.map((t) => (
                          <option key={t} value={t} className="bg-[#121214]">{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="f-msg" className={labelCls}>{form.fields.message.label} *</label>
                      <textarea id="f-msg" name="message" required rows={4} placeholder={form.fields.message.placeholder} className={`${inputCls} resize-none`} />
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" name="nda" className="mt-1 w-4 h-4 accent-[#8B5CF6]" />
                      <span className="text-sm text-gray-300 leading-relaxed">{form.ndaCheckbox}</span>
                    </label>
                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" name="rodo" required className="mt-1 w-4 h-4 accent-[#8B5CF6]" />
                        <span className="text-sm text-gray-300 leading-relaxed">{form.rodo} *</span>
                      </label>
                      <p className="text-xs text-gray-500 leading-relaxed mt-2 ml-7">
                        {form.rodoInfo}{" "}
                        <a href="/polityka-prywatnosci" className="underline hover:text-gray-300">Polityka prywatności</a>.
                      </p>
                    </div>

                    {formStatus === "error" && <p role="alert" className="text-base text-red-400">{errorMsg}</p>}

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className="w-full py-4 bg-accent-primary text-white font-space font-bold text-lg rounded-xl hover:bg-white hover:text-black transition-colors disabled:opacity-50"
                    >
                      {formStatus === "submitting" ? "Wysyłanie..." : form.submit}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ═════════ FOOTER ═════════ */}
      <footer className="relative z-10 border-t border-white/10 bg-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-3 gap-10 text-base text-gray-400">
          <div>
            <p className="font-space font-bold text-white text-2xl mb-2">{CONTENT.brand}</p>
            <p>{footer.tagline}</p>
          </div>
          <address className="not-italic leading-relaxed">
            <p className="text-gray-100">{footer.company}</p>
            <p>{footer.address}</p>
            <a href={`mailto:${footer.email}`} className="font-mono text-violet-300 hover:text-white">{footer.email}</a>
          </address>
          <ul className="space-y-2">
            {footer.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">{l.label}</a>
              </li>
            ))}
            <li>
              <button
                onClick={() => {
                  try { localStorage.removeItem("codeast_cookies"); } catch { /* tryb prywatny */ }
                  setConsent(null);
                }}
                className="hover:text-white text-left"
              >
                Ustawienia cookies
              </button>
            </li>
          </ul>
        </div>
        <p className="text-center text-sm text-gray-500 pb-10 xl:pb-28">{footer.copyright}</p>
      </footer>

      {/* ═════════ COOKIES ═════════ */}
      {consent === null && (
        <div
          role="dialog"
          aria-label="Ustawienia prywatności"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:w-[440px] xl:bottom-24 bg-[#121214] border border-white/10 p-6 rounded-2xl z-[999] shadow-[0_10px_40px_rgba(0,0,0,0.8)]"
        >
          <h4 className="font-space font-bold text-lg mb-2">Ciasteczka i prywatność</h4>
          <p className="text-sm text-gray-300 mb-5 leading-relaxed">
            Niezbędne pliki cookies zapewniają działanie serwisu. Za Twoją zgodą używamy też cookies analitycznych, aby
            poprawiać jakość portalu. Szczegóły w <a href="/cookies" className="underline">Polityce cookies</a>.
          </p>
          <div className="flex gap-3">
            <button onClick={() => saveConsent("necessary")} className="flex-1 py-2.5 border border-white/25 font-bold text-sm rounded-lg hover:bg-white/10 transition-colors">
              Tylko niezbędne
            </button>
            <button onClick={() => saveConsent("all")} className="flex-1 py-2.5 bg-white text-black font-bold text-sm rounded-lg hover:bg-gray-200 transition-colors">
              Akceptuję wszystkie
            </button>
          </div>
        </div>
      )}
    </div>
  );
}