import { useState } from "react";
import { Wrap } from "./helpers";

const numbers = [
  { v: "100+", l: "Projects delivered", art: "shield" },
  { v: "4.9", l: "Clutch rating", art: "clutch" },
  { v: "40+", l: "In-house specialists", art: "people" },
  { v: "15+", l: "Countries reached", art: "pin" },
];

function NumberArt({ kind, on }) {
  const line = on ? "bg-white/15" : "bg-slate-200";
  if (kind === "shield") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2">
        <span className={`absolute left-[48%] top-0 h-[36%] w-px ${line}`} />
        <svg viewBox="0 0 90 104" className="absolute left-1/2 top-1/2 h-[110px] w-[95px] -translate-x-[42%] -translate-y-[58%]">
          <path d="M45 4 L82 16 V50 C82 76 64 92 45 100 C26 92 8 76 8 50 V16 Z" fill={on ? "rgba(96,165,250,0.22)" : "#ffffff"} stroke={on ? "#93c5fd" : "#e2e8f0"} strokeWidth="2.5" />
          <path d="m27 52 12 12 24-26" fill="none" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={`absolute bottom-[-34px] left-1/2 h-[120px] w-[140px] -translate-x-[42%] rounded-t-[28px] border ${on ? "border-white/10" : "border-slate-200"}`} />
      </div>
    );
  }
  if (kind === "clutch") {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2">
        <div className="absolute bottom-[-22%] right-[4%] size-36 rotate-[24deg] rounded-[34px] bg-[linear-gradient(140deg,#bfdbfe,#2563eb)] opacity-90" />
        <div className="absolute bottom-[-28%] right-[30%] size-28 rotate-[16deg] rounded-[28px] bg-[linear-gradient(140deg,#eff6ff,#60a5fa)] opacity-70" />
        <div className="absolute right-[24%] top-[20%] grid size-12 rotate-[-6deg] place-items-center rounded-xl bg-[#0f172a] text-xl font-black text-white shadow-xl ring-1 ring-white/25">C<span className="absolute bottom-2 right-2 size-1.5 rounded-full bg-rose-500" /></div>
        <span className="absolute left-[22%] top-[20%] text-lg font-bold text-blue-400">+</span>
        <span className="absolute left-[38%] top-[34%] text-xs font-bold text-blue-300">+</span>
        <span className="absolute right-[6%] top-[14%] text-sm font-bold text-blue-300">+</span>
        <span className={`absolute bottom-4 right-6 text-[10px] font-medium ${on ? "text-white/50" : "text-slate-300"}`}>4.9 / 5.0</span>
      </div>
    );
  }
  if (kind === "people") {
    const ring = on ? "ring-white/20 bg-white/10" : "ring-slate-200 bg-white";
    return (
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2">
        <span className={`absolute left-[8%] right-0 top-[30%] h-px ${line}`} />
        <span className={`absolute left-[30%] top-0 h-[30%] w-px ${line}`} />
        <span className={`absolute right-[12%] top-[30%] h-[16%] w-px ${line}`} />
        {[["left-[16%]", false], ["left-[42%]", true], ["left-[68%]", false]].map(([pos, mid], i) => (
          <span key={i} className={`absolute ${pos} top-[22%] grid size-12 place-items-center rounded-full shadow-sm ring-1 ${mid ? "bg-white text-blue-600 ring-blue-200" : `${ring} ${on ? "text-white/40" : "text-slate-300"}`}`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7Z" /></svg>
          </span>
        ))}
        <span className="absolute left-[52%] top-[54%] rounded-full bg-blue-500 px-3 py-1 text-[10px] font-semibold text-white shadow-lg">Dipa Inhouse</span>
        <span className="absolute left-[48%] top-[50%] size-0 border-x-[6px] border-b-[10px] border-x-transparent border-b-blue-500" />
      </div>
    );
  }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-1/2">
      <span className={`absolute left-1/2 top-0 h-[26%] w-px ${line}`} />
      <span className={`absolute bottom-0 left-1/2 h-[18%] w-px ${line}`} />
      <svg viewBox="0 0 80 90" className="absolute left-1/2 top-1/2 h-[96px] w-[84px] -translate-x-1/2 -translate-y-1/2">
        <path d="M40 4 L70 14 V40 C70 61 56 76 40 84 C24 76 10 61 10 40 V14 Z" fill={on ? "rgba(96,165,250,0.22)" : "#ffffff"} stroke={on ? "#93c5fd" : "#e2e8f0"} strokeWidth="2.5" />
        <path d="M40 26c-7 0-12 5-12 11 0 8 12 18 12 18s12-10 12-18c0-6-5-11-12-11Z" fill="#3b82f6" />
        <circle cx="40" cy="37" r="4" fill="#ffffff" />
      </svg>
    </div>
  );
}

export default function Numbers() {
  const [active, setActive] = useState(1);
  return (
    <section id="about" className="bg-[#f3f6f9] py-24">
      <Wrap>
        <div className="reveal flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-[32px] font-medium tracking-[-0.02em] md:text-[44px]">The Numbers <span className="text-slate-400">Behind Our Work</span></h2>
          <p className="max-w-[230px] text-right text-sm leading-relaxed text-slate-500 max-md:text-left">Design engineered to reduce churn and build instant authority</p>
        </div>
        <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
          {numbers.map((n, i) => {
            const on = active === i;
            return (
              <div key={n.l} onMouseEnter={() => setActive(i)}
                className={`relative flex h-[200px] cursor-default items-center overflow-hidden rounded-[10px] px-8 transition-all duration-500 md:h-[236px] md:px-10 ${on ? "bg-[linear-gradient(115deg,#111c31_0%,#153a76_52%,#1c5cd6_100%)] text-white shadow-[0_28px_60px_rgba(20,60,150,0.35)]" : "bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"}`}>
                {on && <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(147,197,253,0.35)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_left,black,transparent_65%)]" />}
                <div className="relative z-10">
                  <div className="text-[38px] font-semibold tracking-tight md:text-[44px]">{n.v}</div>
                  <div className={`mt-1 text-[15px] ${on ? "text-white/75" : "text-slate-500"}`}>{n.l}</div>
                </div>
                <NumberArt kind={n.art} on={on} />
              </div>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}
