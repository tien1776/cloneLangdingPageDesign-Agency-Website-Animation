import { Wrap, Icon } from "./helpers";

const metrics = [
  ["100", "Best Practice", "Implementing industry standards for optimal results.", "thumb"],
  ["60ms", "Blocking Time", "Reducing load times and enhancing efficiency on system.", "timer"],
  ["96", "Performance", "Responsive and optimized for speed on every device.", "bolt"],
];

function AsconeMockup() {
  return (
    <div className="rounded-[4px] bg-[#1a1a1a] p-4 ring-1 ring-white/5 md:p-5">
      <div className="overflow-hidden rounded-[3px]">
        <div className="flex items-center justify-center gap-3 bg-[#0d3b2b] py-1.5 text-center text-[9px] text-emerald-50/90">
          ✦ Season 2026 · Early bird registration now open <span className="opacity-60">×</span>
        </div>
        <div className="bg-[#f6f4ee] p-4 text-[#0f2b22] md:p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[14px] font-bold tracking-tight"><i aria-hidden className="inline-block size-3.5 -skew-x-12 rounded-[2px] bg-[#0f2b22]" />Ascone</span>
            <span className="hidden gap-5 text-[9px] text-slate-500 sm:flex"><span>Features</span><span>Company</span><span>Insight</span></span>
            <span className="flex items-center gap-2 text-[9px]"><span className="text-slate-600">Login</span><span className="rounded-full bg-[#0f3d2e] px-3 py-1 font-semibold text-white">Sign Up</span></span>
          </div>

          <div className="mt-6 grid items-center gap-5 md:mt-8 md:grid-cols-[1fr_0.95fr] md:gap-7">
            <div>
              <div className="text-[8px] font-bold uppercase tracking-[0.18em] text-emerald-800">Try it now!</div>
              <h3 className="mt-3 text-[30px] font-semibold leading-[1.02] tracking-[-0.02em] md:text-[40px]">Change the way you use your <em className="font-serif italic">money</em></h3>
              <p className="mt-4 max-w-[290px] text-[10px] leading-relaxed text-slate-500 md:text-[11px]">From your everyday spending, to planning for your future with savings and investments, Ascone helps you get more from your money.</p>
              <div className="mt-5 flex items-center gap-3">
                <span className="rounded-full bg-[#0f3d2e] px-4 py-2 text-[9px] font-semibold text-white">Get Started Now</span>
                <span className="text-[9px] leading-tight"><span className="text-amber-400">★★★★★</span> <b>5.0</b><br /><span className="text-slate-400">from 120+ reviews</span></span>
              </div>
            </div>

            <div className="grid h-[215px] grid-cols-2 grid-rows-[1.5fr_1fr] gap-2 md:h-[255px]">
              {/* phone photo card */}
              <div className="relative overflow-hidden rounded-[10px] bg-[linear-gradient(150deg,#cfd4cc,#9aa297_60%,#7c8479)]">
                <div className="absolute left-1/2 top-1/2 h-[88%] w-[46%] -translate-x-1/2 -translate-y-1/2 rotate-[-14deg] rounded-[12px] border-[3px] border-[#1f2937] bg-[#f8fafc] p-1.5 shadow-xl">
                  <i className="mt-0.5 block h-1 w-6 rounded bg-slate-200" />
                  <div className="mt-1.5 rounded-md bg-emerald-100 p-1.5"><div className="h-1 w-8 rounded bg-emerald-600/50" /><div className="mt-1 h-1.5 w-10 rounded bg-emerald-800/60" /></div>
                  <div className="mt-1 space-y-1"><i className="block h-1 w-full rounded bg-slate-200" /><i className="block h-1 w-3/4 rounded bg-slate-200" /></div>
                  <div className="absolute bottom-2 left-1.5 right-1.5 h-3 rounded-full bg-[#0f3d2e]" />
                </div>
              </div>
              {/* 56+ currencies */}
              <div className="relative rounded-[10px] bg-[#e9e5d6] p-3">
                <div className="text-[24px] font-semibold leading-none tracking-tight md:text-[28px]">56+</div>
                <div className="mt-1 text-[9px] text-slate-600">Currencies</div>
                <Icon name="globe" className="absolute bottom-2.5 right-2.5 size-9 text-[#0f2b22]" />
              </div>
              {/* users active */}
              <div className="rounded-[10px] bg-[#eaf1ea] p-3">
                <div className="text-[10px] leading-none text-[#0f2b22]">✧ ✦</div>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[9px] font-medium">Users Active</span>
                  <span className="flex -space-x-1.5"><i className="size-4 rounded-full bg-amber-200 ring-1 ring-white" /><i className="size-4 rounded-full bg-slate-400 ring-1 ring-white" /><i className="size-4 rounded-full bg-emerald-300 ring-1 ring-white" /></span>
                </div>
              </div>
              {/* saving */}
              <div className="relative overflow-hidden rounded-[10px] bg-[#10382a] p-3 text-white">
                <div className="text-[22px] font-semibold leading-none tracking-tight md:text-[26px]">$196,000 <span className="align-middle text-[12px]">↑</span></div>
                <div className="text-[9px] text-white/60">Saving</div>
                <svg viewBox="0 0 100 30" className="absolute bottom-2 left-2 h-6 w-[calc(100%-16px)]" fill="none"><path d="M1 26 C12 25 16 17 28 19 C40 21 46 10 58 13 C70 16 78 6 90 8 C94 8 97 5 99 3" stroke="#a7f3d0" strokeWidth="1.5" strokeLinecap="round" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Validated() {
  return (
    <section className="bg-black py-24 text-white">
      <Wrap>
        <h2 className="reveal max-w-xl text-[34px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[50px]">
          <span className="text-[#b9c4d2]">User-Friendly Products</span><br />Validated in Production
        </h2>

        {/* project bar */}
        <div className="reveal mt-12 overflow-hidden rounded-[4px] bg-[#1a1a1a] ring-1 ring-white/5">
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 md:px-7">
            <div className="flex items-center gap-4">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#101010] ring-1 ring-white/15">
                <span className="flex -skew-x-12 gap-1"><i className="block h-4 w-2 rounded-[1px] bg-white" /><i className="block h-4 w-2 rounded-[1px] bg-white" /></span>
              </span>
              <div>
                <div className="flex items-center gap-1.5 text-[19px] font-semibold">Ascone <span className="text-sm text-white/60">↗</span></div>
                <p className="mt-0.5 text-sm text-white/50">Ascone helps you get more from your money just in one app <span className="mx-1 text-white/25">|</span> Honorable Mention — Awwwards</p>
              </div>
            </div>
            <div aria-hidden className="flex gap-2 text-white/80"><span className="grid size-10 place-items-center rounded-full border border-white/15">←</span><span className="grid size-10 place-items-center rounded-full border border-white/15">→</span></div>
          </div>
          <div className="h-[3px] w-full bg-white/5"><div className="h-full w-[16%] bg-emerald-300" /></div>
        </div>

        {/* bento */}
        <div className="reveal mt-6 grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <AsconeMockup />
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[4px] bg-[#1a1a1a] p-7 ring-1 ring-white/5">
            <div aria-hidden className="absolute -right-10 -top-16 size-72 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.45),transparent_65%)]" />
            <div aria-hidden className="absolute right-0 top-0 h-48 w-60 bg-[radial-gradient(rgba(110,231,183,0.55)_1px,transparent_1px)] [background-size:14px_14px] [mask-image:radial-gradient(circle_at_80%_10%,black,transparent_72%)]" />
            <div className="relative">
              <p className="text-sm text-white/55">Reviewed by</p>
              <p className="mt-1 text-[22px] font-semibold">Google <span className="text-base font-normal text-white/70">Lighthouse</span></p>
            </div>
            <div className="relative mt-16 pb-1">
              <div className="text-[64px] font-semibold leading-none tracking-tight text-emerald-400">98</div>
              <h3 className="mt-4 text-lg font-semibold">Accessibility</h3>
              <p className="mt-1 text-[15px] text-white/45">Make digital product usable for everyone.</p>
            </div>
          </div>
        </div>

        {/* lighthouse metrics */}
        <div className="reveal mt-6 grid gap-6 md:grid-cols-3">
          {metrics.map(([v, t, d, ic]) => (
            <div key={t} className="flex items-start justify-between gap-4 rounded-[4px] bg-[#171717] p-7 ring-1 ring-white/5">
              <div>
                <div className="text-[44px] font-medium leading-none tracking-tight text-emerald-400">{v}</div>
                <h3 className="mt-8 font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/45">{d}</p>
              </div>
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-xl bg-black text-emerald-300 ring-1 ring-emerald-400/30"><Icon name={ic} className="size-6" /></span>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
