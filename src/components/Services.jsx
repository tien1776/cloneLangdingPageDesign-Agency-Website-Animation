import { useState } from "react";
import { Wrap } from "./helpers";

const services = [
  { n: "01", t: "UI/UX Design", d: "Research-driven interfaces for SaaS, fintech and web apps — user flows, design systems and clickable prototypes that turn complex problems into effortless experiences." },
  { n: "02", t: "Development", d: "Webflow Partner and Verified Framer Expert. We build marketing websites, web applications and CMS-driven platforms." },
  { n: "03", t: "Logo & Branding", d: "Identity systems that stick — logo suites, brand guidelines and visual languages built to scale from first pitch to global launch." },
  { n: "04", t: "3D & 2D Illustration", d: "Custom illustrations for digital products — 3D renders, 2D artwork, brand illustration systems and UI assets." },
  { n: "05", t: "Motion Design", d: "UI animation, micro-interactions, explainer videos and motion graphics. Live and Lottie expertise for production-ready motion." },
];

function ServicePreview({ kind }) {
  const base = "relative h-[170px] w-[250px] overflow-hidden rounded-xl shadow-[0_30px_60px_rgba(15,23,42,0.22)] ring-1 ring-slate-200";
  if (kind === 1) {
    return (
      <div className={`${base} bg-[linear-gradient(135deg,#e8e8ea,#c9cbd0)]`}>
        <div className="absolute left-1/2 top-6 w-[78%] -translate-x-1/2 [transform:rotate(-4deg)]">
          <div className="rounded-t-md border-[4px] border-b-0 border-[#1c1c1f] bg-[#1c1c1f]">
            <div className="rounded-t-[3px] bg-white p-2">
              <div className="flex items-center gap-1"><i className="size-1 rounded-full bg-rose-400" /><i className="size-1 rounded-full bg-amber-400" /><i className="size-1 rounded-full bg-emerald-400" /><i className="ml-1 h-1 w-10 rounded-full bg-slate-200" /></div>
              <div className="mt-1.5 flex gap-2">
                <div className="flex-1"><div className="h-1.5 w-8 rounded bg-slate-300" /><div className="mt-1 text-[9px] font-bold text-slate-800">$24,560</div><svg viewBox="0 0 90 22" className="mt-1 h-5 w-full" fill="none"><path d="M1 18 C12 16 16 8 28 11 C40 14 46 4 58 7 C70 10 78 3 89 2" stroke="#6366f1" strokeWidth="1.5" /></svg></div>
                <div className="grid w-9 place-items-center rounded border-[2px] border-violet-500 text-[6px] font-bold">98%</div>
              </div>
            </div>
          </div>
          <div className="mx-auto -mt-px h-7 w-[104%] -translate-x-[2%] bg-[linear-gradient(180deg,#b4b5ba,#7b7d84_55%,#d5d6da)] [clip-path:polygon(5%_0,95%_0,100%_100%,0_100%)]">
            <div className="mx-auto h-2.5 w-[62%] bg-[#1a1a1d] [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.18)_0_1px,transparent_1px_6px)]" />
          </div>
        </div>
      </div>
    );
  }
  if (kind === 2) {
    return (
      <div className={`${base} bg-[linear-gradient(140deg,#1d4ed8,#3b82f6_55%,#93c5fd)]`}>
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className="absolute left-5 top-5 grid size-16 place-items-center rounded-2xl bg-white text-3xl font-black text-blue-600 shadow-xl">D</div>
        <div className="absolute bottom-6 left-5 text-white"><div className="text-[13px] font-extrabold tracking-[0.18em]">DIPA STUDIO</div><div className="mt-1 h-1 w-16 rounded bg-white/60" /><div className="mt-1 h-1 w-10 rounded bg-white/40" /></div>
        <div className="absolute right-5 top-8 grid grid-cols-3 gap-1.5">{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <i key={i} className={`size-3 rounded-full ${i === 4 ? "bg-white" : "bg-white/30"}`} />)}</div>
      </div>
    );
  }
  if (kind === 3) {
    return (
      <div className={`${base} bg-[linear-gradient(135deg,#f1f3f6,#d7dde5)]`}>
        <div className="absolute left-7 top-6 size-14 rotate-12 rounded-2xl bg-[linear-gradient(140deg,#bfdbfe,#2563eb)] shadow-[8px_10px_0_rgba(37,99,235,0.25)]" />
        <div className="absolute left-24 top-12 size-10 -rotate-12 rounded-xl bg-[linear-gradient(140deg,#93c5fd,#1d4ed8)] shadow-[5px_6px_0_rgba(29,78,216,0.3)]" />
        <div className="absolute right-6 top-6 size-16 rounded-full border-[9px] border-[#3b82f6] shadow-[4px_5px_0_rgba(37,99,235,0.25)]" />
        <div className="absolute bottom-5 left-7 flex items-end gap-2"><span className="h-6 w-4 rounded-t bg-blue-300" /><span className="h-10 w-4 rounded-t bg-blue-400" /><span className="h-14 w-4 rounded-t bg-blue-600" /></div>
        <div className="absolute bottom-5 right-7 grid size-11 place-items-center rounded-full bg-white text-lg font-black text-blue-600 shadow-md">D</div>
      </div>
    );
  }
  if (kind === 4) {
    return (
      <div className={`${base} bg-[#101318] p-3`}>
        <div className="flex items-center justify-between text-[8px] text-white/50"><span>Analytics</span><span className="rounded-full bg-orange-400 px-2 py-0.5 font-bold text-slate-900">Live</span></div>
        <div className="mt-2 flex items-end gap-1.5">
          <div><div className="text-[8px] text-white/40">Revenue</div><div className="text-base font-bold text-white">$48,120</div></div>
          <div className="ml-auto flex h-12 items-end gap-1">{[30, 55, 40, 75, 60, 95].map((h, i) => <i key={i} className={`w-2 rounded-sm ${i === 5 ? "bg-orange-400" : "bg-white/20"}`} style={{ height: `${h}%` }} />)}</div>
        </div>
        <div className="mt-2 rounded-lg bg-white p-2">
          <div className="flex items-center gap-2"><div className="grid size-9 place-items-center rounded-full border-[3px] border-orange-400 text-[7px] font-bold text-slate-800">65%</div><div className="flex-1 space-y-1"><div className="h-1.5 w-full rounded bg-slate-200" /><div className="h-1.5 w-2/3 rounded bg-slate-200" /><div className="h-1.5 w-4/5 rounded bg-orange-200" /></div></div>
        </div>
        <div className="absolute right-3 top-3 hidden" />
      </div>
    );
  }
  return (
    <div className={`${base} bg-[#f8fafc] p-3`}>
      <div className="flex items-center justify-between"><div className="h-2 w-14 rounded bg-slate-800" /><div className="h-4 w-10 rounded-full bg-blue-600" /></div>
      <div className="mt-2 flex gap-2">
        <div className="w-10 space-y-1.5 rounded-lg bg-white p-1.5 ring-1 ring-slate-200"><div className="h-1.5 w-full rounded bg-blue-500" /><div className="h-1.5 w-3/4 rounded bg-slate-200" /><div className="h-1.5 w-2/3 rounded bg-slate-200" /></div>
        <div className="flex-1 space-y-2">
          <div className="rounded-lg bg-white p-2 ring-1 ring-slate-200"><div className="h-1.5 w-12 rounded bg-slate-300" /><div className="mt-1.5 text-[9px] font-bold text-slate-800">$1,870,589</div><svg viewBox="0 0 100 20" className="h-5 w-full" fill="none"><path d="M1 17 C14 15 18 7 32 10 C46 13 52 4 66 6 C80 8 88 2 99 2" stroke="#2563eb" strokeWidth="1.6" /></svg></div>
          <div className="grid grid-cols-2 gap-2"><div className="h-9 rounded-lg bg-blue-600" /><div className="h-9 rounded-lg bg-white ring-1 ring-slate-200" /></div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const [active, setActive] = useState(1);
  return (
    <section id="services" className="py-20 md:py-24">
      <Wrap>
        <h2 className="reveal text-center text-[42px] font-medium tracking-[-0.02em] md:text-[56px]">
          <span className="bg-gradient-to-r from-slate-900 via-slate-500 to-slate-400 bg-clip-text text-transparent">What</span> We Do
        </h2>
        <p className="reveal mx-auto mt-5 max-w-[520px] text-center text-[15px] leading-relaxed text-slate-500">
          We create digital experiences that make a difference. By bringing together strategy, design, and technology, we help businesses transform ideas into impactful solutions.
        </p>

        <div className="relative mx-auto mt-14 max-w-[1120px]">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <button key={s.n} type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-expanded={on}
                className={`group relative block w-full border-t text-left transition-colors duration-300 last:border-b lg:pr-[300px] ${on ? "border-blue-500" : "border-slate-200"}`}>
                <span className="flex items-baseline gap-4 pt-6">
                  <span className="w-7 shrink-0 text-[15px] text-slate-400">({s.n})</span>
                  <span className={`text-[22px] font-semibold tracking-tight transition-colors md:text-[27px] ${on ? "text-blue-600" : "text-slate-900"}`}>{s.t}</span>
                </span>
                <span className={`grid pl-11 transition-all duration-500 ${on ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden">
                    <span className="block max-w-[430px] pb-6 text-[15px] leading-relaxed text-slate-500">{s.d}</span>
                  </span>
                </span>
                {!on && <span className="block h-6" />}
                <span aria-hidden className={`absolute right-0 top-5 grid size-11 place-items-center rounded-full border text-lg transition-all duration-300 ${on ? "border-blue-600 bg-blue-600 text-white shadow-[0_8px_20px_rgba(37,99,235,0.35)]" : "border-slate-200 text-slate-500"}`}>↗</span>
              </button>
            );
          })}
          <div aria-hidden className="pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 lg:block">
            <ServicePreview kind={active} />
          </div>
        </div>
      </Wrap>
    </section>
  );
}
