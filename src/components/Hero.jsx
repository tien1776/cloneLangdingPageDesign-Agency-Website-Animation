import { NAV, LogoMark, Laurel, Wrap } from "./helpers";
import glassD from "../assets/glass-d.png";

function FloatCards() {
  return (
    <>
      <div aria-hidden className="animate-floaty pointer-events-none absolute left-0 top-[26%] hidden w-48 rounded-2xl border border-white/70 bg-white/45 p-4 text-left shadow-[0_24px_60px_rgba(30,80,170,0.14)] backdrop-blur-md lg:block xl:left-[2%]">
        <p className="text-[11px] font-medium text-slate-500">Portfolio value</p>
        <p className="text-xl font-semibold tracking-tight text-slate-800">$1,870,589</p>
        <svg viewBox="0 0 160 50" className="mt-2 h-12 w-full" fill="none">
          <path d="M2 42 C20 40 26 28 44 30 C62 32 70 18 88 20 C106 22 118 8 136 10 C146 11 152 6 158 4" stroke="#2563eb" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M2 42 C20 40 26 28 44 30 C62 32 70 18 88 20 C106 22 118 8 136 10 C146 11 152 6 158 4" stroke="#ffffff" strokeWidth="6" strokeOpacity="0.35" strokeLinecap="round" />
        </svg>
      </div>

      <div aria-hidden className="animate-floaty pointer-events-none absolute bottom-[16%] left-[7%] hidden w-36 rounded-2xl border border-white/70 bg-white/40 p-3.5 text-left shadow-[0_20px_50px_rgba(30,80,170,0.12)] backdrop-blur-md lg:block" style={{ animationDelay: "1.4s" }}>
        <p className="text-[10px] font-medium text-slate-500">Conversion</p>
        <div className="mt-2 flex items-center gap-3">
          <svg viewBox="0 0 44 44" className="size-11 -rotate-90"><circle cx="22" cy="22" r="17" fill="none" stroke="#dbeafe" strokeWidth="6" /><circle cx="22" cy="22" r="17" fill="none" stroke="#2563eb" strokeWidth="6" strokeDasharray="107" strokeDashoffset="34" strokeLinecap="round" /></svg>
          <span className="text-lg font-semibold text-slate-800">68%</span>
        </div>
      </div>

      <div aria-hidden className="animate-floaty pointer-events-none absolute right-0 top-[22%] hidden w-44 rounded-2xl border border-white/70 bg-white/45 p-4 text-left shadow-[0_24px_60px_rgba(30,80,170,0.14)] backdrop-blur-md lg:block xl:right-[1%]" style={{ animationDelay: "0.7s" }}>
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500"><span>Monthly growth</span><span className="text-blue-600">+24%</span></div>
        <div className="mt-3 flex h-16 items-end gap-1.5">
          {[35, 55, 42, 70, 58, 85, 64, 100].map((h, i) => (
            <span key={i} className={`flex-1 rounded-sm ${i > 5 ? "bg-blue-600" : "bg-blue-300/80"}`} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <div aria-hidden className="animate-floaty pointer-events-none absolute bottom-[20%] right-[6%] hidden w-40 rounded-2xl border border-white/70 bg-white/40 p-3.5 text-left shadow-[0_20px_50px_rgba(30,80,170,0.12)] backdrop-blur-md lg:block" style={{ animationDelay: "2s" }}>
        <p className="text-[10px] font-medium text-slate-500">Active users</p>
        <div className="mt-1 flex items-end justify-between"><span className="text-xl font-semibold text-slate-800">12.4k</span>
          <svg viewBox="0 0 60 24" className="h-6 w-14" fill="none"><path d="M1 20 C10 18 14 10 22 12 C30 14 34 4 42 8 C48 11 54 3 59 2" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" /></svg>
        </div>
      </div>
    </>
  );
}

export default function Hero() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <Wrap className="flex items-center justify-between py-5">
          <a href="#top" className="flex items-center gap-2.5 text-[15px] font-extrabold tracking-[0.16em]"><LogoMark /> DIPA INHOUSE</a>
          <nav className="hidden items-center gap-9 text-[15px] md:flex" aria-label="Primary">
            {NAV.map(([l, h]) => <a key={l} href={h} className="text-slate-700 transition hover:text-blue-600">{l}</a>)}
          </nav>
          <a href="#contact" className="group flex items-center gap-2 rounded-full bg-blue-600 py-1.5 pl-1.5 pr-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.3)] transition hover:bg-blue-700">
            <span className="grid size-7 place-items-center rounded-full bg-white text-blue-600 transition group-hover:translate-x-0.5">→</span> Start Project
          </a>
        </Wrap>
      </header>

      <section id="top" className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f4faff_22%,#e2f3ff_38%,#d3f0fd_50%,#bfe6fb_66%,#9ac8f9_85%,#86b9f7_100%)]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(37,99,235,0.2)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,transparent_28%,black_80%)]" />
        <Wrap className="relative pt-32 text-center md:pt-36">
          <p className="reveal flex items-center justify-center gap-2.5 text-sm font-medium text-blue-600">
            <Laurel className="h-4 w-4" /> Top Notch Design Agency <Laurel className="h-4 w-4" />
          </p>
          <h1 className="reveal mx-auto mt-5 max-w-[900px] text-[40px] font-medium leading-[1.1] tracking-[-0.025em] text-[#0b1220] sm:text-[56px] lg:text-[68px]">
            Crafting User-Friendly<br />
            Products
            <span aria-hidden className="mx-3 inline-flex h-[0.6em] w-[1.55em] items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(160deg,#ffffff,#e8f3ff_55%,#bcdcff)] align-middle shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_6px_16px_rgba(37,99,235,0.18)] ring-1 ring-white/80">
              <img src={glassD} alt="" draggable="false" className="h-[0.78em] w-auto max-w-none [filter:brightness(1.35)_saturate(0.55)_drop-shadow(0_2px_2px_rgba(37,99,235,0.25))]" />
            </span>
            Aesthetically
          </h1>
          <p className="reveal mx-auto mt-5 max-w-[430px] text-base leading-relaxed text-slate-500">
            Help find solutions that are intuitive and in accordance with client business goals.
          </p>
          <div className="reveal mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="rounded-full bg-blue-600 px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_rgba(37,99,235,0.35)] transition hover:bg-blue-700">Start Your Project</a>
            <a href="#work" className="rounded-full border border-blue-600/70 px-7 py-3.5 text-[15px] font-medium text-blue-600 transition hover:bg-white/60">View Our Work</a>
          </div>

          <div className="relative mx-auto mt-2 h-[430px] sm:h-[510px] md:h-[560px]">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[92%] bg-[radial-gradient(ellipse_at_50%_60%,rgba(29,78,216,0.14),rgba(29,78,216,0.04)_50%,transparent_70%)]" />
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute left-[2%] top-[10%] w-[220px] rounded-2xl border border-blue-900/10 bg-white/20 p-4 opacity-35 blur-[0.2px] sm:left-[5%] sm:w-[260px]">
                <div className="mb-3 h-2 w-20 rounded bg-blue-900/20" />
                <svg viewBox="0 0 220 90" className="h-[90px] w-full">
                  <polyline fill="none" stroke="rgba(37,99,235,0.45)" strokeWidth="2.5" points="0,72 28,58 56,64 84,36 112,44 140,22 168,30 196,12 220,18" />
                  <polyline fill="none" stroke="rgba(147,197,253,0.7)" strokeWidth="2" points="0,80 28,74 56,76 84,60 112,62 140,48 168,54 196,40 220,44" />
                  {[20,40,60,80].map((y) => <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="rgba(30,64,175,0.08)" />)}
                </svg>
              </div>
              <div className="absolute right-[2%] top-[18%] w-[190px] rounded-2xl border border-blue-900/10 bg-white/20 p-4 opacity-30 blur-[0.2px] sm:right-[6%] sm:w-[230px]">
                <div className="mb-3 flex gap-2">
                  <div className="h-2 w-14 rounded bg-blue-900/20" />
                  <div className="h-2 w-8 rounded bg-blue-900/10" />
                </div>
                <div className="flex h-[86px] items-end gap-2">
                  {[28, 46, 34, 62, 44, 76, 54].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-blue-500/25" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="absolute left-[10%] top-[58%] hidden w-[160px] rounded-2xl border border-blue-900/10 bg-white/15 p-3 opacity-25 sm:block">
                <div className="text-[20px] font-semibold tracking-tight text-blue-900/40">84%</div>
                <div className="mt-2 h-1.5 rounded-full bg-blue-900/10"><div className="h-1.5 w-[84%] rounded-full bg-blue-500/35" /></div>
                <div className="mt-2 h-1.5 rounded-full bg-blue-900/10"><div className="h-1.5 w-[56%] rounded-full bg-blue-400/30" /></div>
              </div>
              <div className="absolute right-[12%] top-[60%] hidden h-[120px] w-[120px] rounded-full border border-blue-900/10 opacity-25 sm:block">
                <div className="absolute inset-[18px] rounded-full border border-blue-900/10" />
                <div className="absolute inset-[38px] rounded-full border border-blue-500/20 bg-blue-500/5" />
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-[1] flex translate-y-[6%] justify-center sm:translate-y-[8%] md:translate-y-[12%]">
              <img src={glassD} alt="" width="900" height="1100" className="h-[560px] w-auto max-w-none [filter:drop-shadow(0_22px_30px_rgba(15,50,140,0.32))] sm:h-[760px] md:h-[900px]" draggable="false" />
            </div>
            <FloatCards />
          </div>
        </Wrap>
      </section>
    </>
  );
}
