import { Wrap, Laurel } from "./helpers";

const cap = "text-[9.5px] font-medium uppercase leading-[1.55] tracking-[0.12em] text-slate-500";

const HexAward = () => (
  <svg viewBox="0 0 64 68" className="h-[58px] w-[54px] shrink-0" aria-hidden>
    <path d="M32 2 L58 16 V46 L32 66 L6 46 V16 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
    <path d="M32 8 L53 19.5 V23 H11 V19.5 Z" fill="#e2e8f0" />
    <rect x="8" y="27" width="48" height="14" fill="#0f172a" />
    <text x="32" y="37.2" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700" fontFamily="Inter, sans-serif">Clutch</text>
    <text x="32" y="54" textAnchor="middle" fill="#64748b" fontSize="7.5" fontWeight="600" fontFamily="Inter, sans-serif">INDONESIA</text>
  </svg>
);

const cell = "flex h-[112px] flex-col items-center justify-center gap-2.5 rounded-[5px] bg-[#f1f4f7] px-4 text-center transition hover:bg-[#e9eef4]";

export default function Awards() {
  return (
    <section id="awards" className="bg-white py-24">
      <Wrap>
        <h2 className="reveal text-center text-[34px] font-medium tracking-[-0.02em] md:text-[46px]">Awards <span className="text-slate-400">&amp; Recognition</span></h2>
        <p className="reveal mx-auto mt-4 max-w-md text-center text-[15px] leading-relaxed text-slate-500">
          Clutch Top Company Indonesia. Dribbble Top Design Agency. Webflow Partner. Verified Framer Expert.
        </p>

        <div className="reveal mx-auto mt-12 grid max-w-[1120px] gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* row 1 — laurel marks */}
          <div className={cell}>
            <span className="flex items-center gap-2 text-slate-900">
              <Laurel className="h-8 w-7" />
              <span className="text-[24px] font-extrabold tracking-tight">Clutch<i className="ml-0.5 inline-block size-1.5 rounded-full bg-rose-500 align-middle" /></span>
              <Laurel className="h-8 w-7" />
            </span>
            <p className={cap}>4.9 avg. score<br />based on reviews</p>
          </div>
          <div className={cell}>
            <span className="flex items-center gap-2 text-blue-500">
              <Laurel className="h-8 w-7" />
              <span className="text-[23px] font-bold tracking-tight">Webflow</span>
              <Laurel className="h-8 w-7" />
            </span>
            <p className={cap}>Honorable Mention<br />Partnership</p>
          </div>
          <div className={cell}>
            <span className="flex items-center gap-2 text-pink-400">
              <Laurel className="h-8 w-7" />
              <span className="font-serif text-[24px] font-bold italic tracking-tight">Dribbble</span>
              <Laurel className="h-8 w-7" />
            </span>
            <p className={cap}>Top Design<br />Agency in Indonesia</p>
          </div>
          <div className={cell}>
            <span className="flex items-center gap-2 text-slate-900">
              <Laurel className="h-8 w-7" />
              <svg viewBox="0 0 20 28" className="h-6 w-4" aria-hidden><path d="M2 2h16v9H10L2 2Zm0 11h16l-8 9-8-9Zm0 11h16v2H2Z" fill="currentColor" /></svg>
              <span className="text-[22px] font-bold tracking-tight">Framer</span>
              <Laurel className="h-8 w-7" />
            </span>
            <p className={cap}>Verified<br />Framer Expert</p>
          </div>

          {/* row 2 — Clutch hex badges */}
          {[
            "Top Web Design Company Information Technology Indonesia",
            "Top Design Company Indonesia 2024",
            "Top Digital Design Company Indonesia 2024",
            "Top User Experience Company Ecommerce Indonesia",
          ].map((t) => (
            <div key={t} className={`${cell} flex-row items-center justify-center gap-3 text-left`}>
              <HexAward />
              <p className={`${cap} max-w-[120px]`}>{t}</p>
            </div>
          ))}

          {/* row 3 */}
          <div className={cell}>
            <span className="text-[25px] font-extrabold tracking-tight text-slate-900">Clutch<i className="ml-0.5 inline-block size-1.5 rounded-full bg-rose-500 align-middle" /></span>
            <p className={cap}>20+ reviews on Clutch</p>
          </div>
          {["Top Company in Indonesia 2021", "Top Company in Indonesia 2022"].map((t) => (
            <div key={t} className={`${cell} flex-row items-center justify-center gap-3 text-left`}>
              <HexAward />
              <p className={`${cap} max-w-[110px]`}>{t}</p>
            </div>
          ))}
          <div className={cell}>
            <span className="flex items-center gap-2.5 text-slate-900">
              <svg viewBox="0 0 48 48" className="size-10 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><circle cx="24" cy="24" r="19" /><path d="M9 18 C18 22 30 22 41 16 M8 32 C18 28 30 30 38 40 M18 7 C26 16 30 28 31 43" /></svg>
              <span className="text-left text-[12px] font-extrabold leading-tight tracking-[0.14em]">DRIBBBLE<br />SELECT</span>
            </span>
            <p className={cap}>Vetted Agency Partner</p>
          </div>
        </div>

        <div className="reveal mx-auto mt-8 flex w-full max-w-[560px] items-center justify-center gap-3 rounded-[3px] bg-black px-6 py-4 text-white">
          <span className="text-xl font-black tracking-tight">W.</span>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/90">Awwwards Honorable Mention</span>
        </div>
      </Wrap>
    </section>
  );
}
