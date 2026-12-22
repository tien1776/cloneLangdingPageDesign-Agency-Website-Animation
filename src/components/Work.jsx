import { Wrap } from "./helpers";

/* ---------------- project mockups (built with CSS, no external art) ---------------- */

function MyntexArt() {
  const rows = [
    ["A", "bg-red-500", "Avalanche", "AVAX", "$945.72", "+2.34%"],
    ["S", "bg-violet-600", "Stacks", "STX", "$43,170.56", "+1.20%"],
    ["C", "bg-emerald-600", "Compound", "COMP", "$6,012.03", "+4.10%"],
  ];
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0b0d]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,rgba(255,255,255,0.16),transparent_55%),radial-gradient(ellipse_at_80%_85%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,255,255,0.2),transparent_65%)]" />
      <div className="absolute left-1/2 top-[8%] w-[47%] -translate-x-1/2 overflow-hidden rounded-[26px] border-[5px] border-[#26262b] bg-[#f7f8fa] shadow-[0_30px_60px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between px-4 pt-2 text-[7px] font-semibold text-slate-800"><span>9:41</span><span>●●●</span></div>
        <div className="px-4 pb-4 pt-2">
          <div className="flex items-center justify-between"><span className="text-[11px] font-bold text-slate-900">Asset List</span><span className="text-[7px] text-slate-400">Holdings ⇅</span></div>
          <div className="mt-2 space-y-1.5">
            {rows.map(([ic, bg, name, sym, price, chg]) => (
              <div key={name} className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
                <span className={`grid size-5 shrink-0 place-items-center rounded-md text-[8px] font-black text-white ${bg}`}>{ic}</span>
                <span className="min-w-0 flex-1 leading-tight"><span className="block truncate text-[8px] font-semibold text-slate-800">{name}</span><span className="block text-[6px] text-slate-400">{sym}</span></span>
                <span className="text-right leading-tight"><span className="block text-[8px] font-semibold text-slate-800">{price}</span><span className="block text-[6px] font-medium text-emerald-500">{chg}</span></span>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-xl bg-[#e9f7ef] p-2.5">
            <div className="text-[8px] font-bold text-slate-900">Create Watchlist</div>
            <div className="mt-0.5 text-[6px] leading-relaxed text-slate-500">Track your favourite coins and get alerts.</div>
            <div className="mt-1.5 flex items-center justify-between"><span className="rounded-full bg-emerald-500 px-2.5 py-1 text-[6px] font-bold text-white">Get Started</span><span className="flex -space-x-1.5"><i className="grid size-4 place-items-center rounded-full bg-amber-300 text-[6px] ring-1 ring-white">◎</i><i className="grid size-4 place-items-center rounded-full bg-orange-300 text-[6px] ring-1 ring-white">●</i></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinerxArt() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(135deg,#e6e6e6,#c7c7c9_55%,#d9d9db)]">
      <div className="absolute inset-x-[10%] top-[9%] [transform:rotate(-5deg)]">
        <div className="mx-auto w-[80%] rounded-t-[14px] border-[6px] border-b-0 border-[#1b1b1e] bg-[#1b1b1e] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
          <div className="overflow-hidden rounded-t-[7px] bg-[#fbfbfc]">
            <div className="flex items-center gap-1 border-b border-slate-200 px-2 py-1"><i className="size-1 rounded-full bg-rose-400" /><i className="size-1 rounded-full bg-amber-400" /><i className="size-1 rounded-full bg-emerald-400" /><i className="ml-2 h-1.5 w-14 rounded-full bg-slate-200" /></div>
            <div className="grid grid-cols-[1.55fr_1fr] gap-2 p-2.5">
              <div>
                <div className="text-[6px] text-slate-400">Total balance</div>
                <div className="text-[12px] font-bold leading-tight text-slate-800">$2,450.00</div>
                <svg viewBox="0 0 120 34" className="mt-1 h-8 w-full" fill="none"><path d="M0 27 C12 25 18 15 30 17 C44 19 50 7 64 11 C78 15 86 3 100 7 C110 9 114 3 120 2" stroke="#7c5cff" strokeWidth="1.6" strokeLinecap="round" /><path d="M0 27 C12 25 18 15 30 17 C44 19 50 7 64 11 C78 15 86 3 100 7 C110 9 114 3 120 2 V34 H0 Z" fill="#7c5cff" opacity="0.08" /></svg>
                <div className="mt-1 flex items-center gap-2">
                  <div className="grid size-8 place-items-center rounded-full border-[3px] border-violet-500 text-[6px] font-bold text-slate-800">98%</div>
                  <div className="flex-1 space-y-1"><i className="block h-1 w-full rounded bg-slate-200" /><i className="block h-1 w-2/3 rounded bg-slate-200" /><i className="block h-1 w-4/5 rounded bg-violet-200" /></div>
                </div>
              </div>
              <div className="rounded-md bg-white p-1.5 ring-1 ring-slate-100">
                <div className="text-[6px] text-slate-400">Win rate</div><div className="text-[10px] font-bold text-slate-800">65%</div>
                <svg viewBox="0 0 60 34" className="mt-1 h-7 w-full" fill="none"><path d="M4 28 A26 26 0 0 1 56 28" stroke="#fde3cf" strokeWidth="7" strokeLinecap="round" /><path d="M4 28 A26 26 0 0 1 44 10" stroke="#fb923c" strokeWidth="7" strokeLinecap="round" /><circle cx="44" cy="10" r="4" fill="#fb923c" /></svg>
                <div className="mt-1 h-1 w-3/4 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
        <div className="relative mx-auto -mt-px h-[48px] w-[94%] bg-[linear-gradient(180deg,#a3a3aa_0%,#6e6e76_45%,#c9c9cf_100%)] shadow-[0_28px_36px_rgba(0,0,0,0.32)] [clip-path:polygon(7%_0,93%_0,100%_100%,0_100%)]">
          <div className="mx-auto mt-1.5 h-4 w-[58%] bg-[#17171a] [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_8px),repeating-linear-gradient(0deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_6px)]" />
          <div className="mx-auto mt-1.5 h-1.5 w-16 rounded-full bg-black/25" />
        </div>
      </div>
    </div>
  );
}

function BravixArt() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#d8d8d8]">
      {/* desktop site */}
      <div className="absolute left-[8%] top-[9%] aspect-[0.86] w-[62%] overflow-hidden rounded-[3px] bg-[#fbfaf7] shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
        <div className="flex items-center justify-between px-2 py-1.5"><span className="flex items-center gap-1 text-[7px] font-bold"><i className="size-2 rounded-sm bg-orange-500" />bravix</span><span className="flex gap-2 text-[5px] text-slate-500"><span>Solution ▾</span><span>Resources ▾</span><span>Pricing</span></span><span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[5px] text-white">Get Demo</span></div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-2 px-3 pb-2 pt-1">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-1.5 py-0.5 text-[5px] font-semibold text-orange-600">New · Custom Commission Plans</span>
            <div className="mt-1 text-[13px] font-extrabold leading-[1.05] tracking-tight text-slate-900">Transform Your B2B Business with AI</div>
            <p className="mt-1 text-[5px] leading-relaxed text-slate-500">Automate product listings, optimize SEO and manage multi-store operations. All in one smart platform.</p>
            <div className="mt-2 flex gap-1.5"><span className="rounded-full bg-orange-500 px-2 py-0.5 text-[5px] font-semibold text-white">Try for Free</span><span className="rounded-full border border-slate-300 px-2 py-0.5 text-[5px]">See Demo</span></div>
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-[5px] text-slate-500">● Active Stores</div><div className="text-[10px] font-bold text-slate-900">12</div>
            {["Shopify", "WooCommerce", "Bravix"].map((x) => <div key={x} className="mt-0.5 flex items-center justify-between rounded bg-white px-1.5 py-0.5 text-[5px] shadow-sm ring-1 ring-slate-100"><span>◈ {x}</span><span className="text-slate-400">✓</span></div>)}
          </div>
        </div>
        <div className="bg-[#0f0f10] px-3 py-3 text-center">
          <div className="text-[4px] tracking-widest text-orange-400">— THE PROBLEM —</div>
          <div className="mt-0.5 text-[8px] font-bold text-white">B2B Operations Are Slower Than They Should Be</div>
          <div className="mt-2 grid grid-cols-2 gap-1.5 text-left">
            <div className="rounded bg-[linear-gradient(135deg,#fb923c,#f43f5e)] p-1.5 text-[5px] leading-relaxed text-white">AI Agents<br /><span className="opacity-75">Automate repetitive tasks</span></div>
            <div className="rounded bg-[#1c1c1e] p-1.5 text-[5px] leading-relaxed text-white/80">Manual product descriptions waste hours<br /><span className="text-white/40">Slow multi-store operations</span></div>
          </div>
        </div>
      </div>
      {/* phone site */}
      <div className="absolute bottom-[9%] right-[8%] top-[16%] aspect-[0.52] overflow-hidden rounded-[8px] border-[3px] border-white bg-[#fbfaf7] shadow-[0_20px_40px_rgba(0,0,0,0.22)]">
        <div className="flex items-center justify-between px-1.5 py-1"><span className="flex items-center gap-0.5 text-[6px] font-bold"><i className="size-1.5 rounded-sm bg-orange-500" />bravix</span><span className="text-[6px] text-slate-400">≡</span></div>
        <div className="px-1.5 pb-2">
          <span className="inline-block rounded-full bg-orange-100 px-1 py-0.5 text-[4px] font-semibold text-orange-600">New · Custom Commission Plans</span>
          <div className="mt-1 text-[8.5px] font-extrabold leading-[1.05] tracking-tight text-slate-900">Transform Your B2B Business with AI</div>
          <p className="mt-1 text-[4.5px] leading-relaxed text-slate-500">Automatically create product listings, optimize SEO, and manage multi-store operations.</p>
          <div className="mt-1.5 rounded-full bg-orange-500 py-0.5 text-center text-[4.5px] font-semibold text-white">Try for Free</div>
          <div className="mt-0.5 rounded-full border border-slate-300 py-0.5 text-center text-[4.5px]">See Demo</div>
          <div className="mt-2 rounded bg-white p-1 ring-1 ring-slate-100"><div className="text-[4px] text-slate-500">● Active Stores</div><div className="text-[7px] font-bold text-slate-900">12</div></div>
        </div>
      </div>
    </div>
  );
}

function LoopraArt() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0b0f0e]">
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(52,211,153,0.3),transparent_65%)]" />
      <div className="relative text-[34px] font-semibold tracking-tight text-white md:text-[40px]">L<span className="text-emerald-300">oo</span>pra</div>
    </div>
  );
}

const ART = { myntex: MyntexArt, finerx: FinerxArt, bravix: BravixArt, loopra: LoopraArt };

const works = [
  { title: "Myntex — Crypto Security Platform", desc: "Full brand and product redesign for a crypto security company. Brand identity, UI/UX design and marketing website.", tags: ["UI/UX", "Mobile App", "Fintech", "Branding", "Logo"], art: "myntex", ratio: "aspect-[4/3.1]" },
  { title: "FinerDX — Fintech Trading Platform", desc: "UI/UX design for a B2B fintech trading platform. Dashboard design, portfolio management and KYC onboarding.", tags: ["UI/UX", "E-Commerce", "Web App", "Product Design", "Branding", "Logo"], art: "finerx", ratio: "aspect-[4/3]" },
  { title: "Bravix — B2B SaaS E-Commerce", desc: "Product design and development for a B2B SaaS e-commerce platform. Complete redesign with scalable design system.", tags: ["UI/UX Design", "CRM", "Website", "Landing Page", "Branding", "Logo"], art: "bravix", ratio: "aspect-[4/2.9]" },
  { title: "Loopra — CRM & Marketing Automation", desc: "Brand identity, UI/UX design and Framer development for a CRM and marketing automation product.", tags: ["Branding", "Logo", "CRM", "Motion"], art: "loopra", ratio: "aspect-[16/10]" },
];

function WorkCard({ w }) {
  const Art = ART[w.art];
  return (
    <article className="reveal group">
      <a href="#contact" className="block" aria-label={`${w.title} — view case study`}>
        <div className={`relative ${w.ratio} overflow-hidden rounded-[5px]`}>
          <div className="h-full w-full transition duration-500 group-hover:scale-[1.02]"><Art /></div>
          <span className="pointer-events-none absolute left-1/2 top-1/2 grid size-[68px] -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-white text-sm font-semibold text-slate-900 opacity-0 shadow-xl transition duration-300 group-hover:scale-100 group-hover:opacity-100">View</span>
        </div>
        <h3 className="mt-6 truncate text-[21px] font-semibold tracking-tight text-slate-900 md:text-[26px]">{w.title}</h3>
        <p className="mt-2 max-w-[500px] text-[15px] leading-relaxed text-slate-500">{w.desc}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {w.tags.map((t) => <li key={t} className="rounded-md bg-slate-100 px-2.5 py-1 text-[13px] text-slate-600">{t}</li>)}
        </ul>
      </a>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-24">
      <Wrap>
        <h2 className="reveal text-center text-[32px] font-medium tracking-tight md:text-[40px]">Featured Work</h2>
        <p className="reveal mx-auto mt-3 max-w-sm text-center text-[15px] leading-relaxed text-slate-500">Explore how our UI/UX design services have solved complex challenges for global brands.</p>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="flex flex-col gap-14">
            <WorkCard w={works[0]} />
            <WorkCard w={works[2]} />
          </div>
          <div className="flex flex-col gap-14">
            <WorkCard w={works[1]} />
            <WorkCard w={works[3]} />
          </div>
        </div>

        <div className="reveal mt-12 text-center">
          <a href="#contact" className="inline-block rounded-full border border-blue-500 px-6 py-3 text-[15px] font-medium text-blue-600 transition hover:bg-blue-600 hover:text-white">View All Work</a>
        </div>
      </Wrap>
    </section>
  );
}
