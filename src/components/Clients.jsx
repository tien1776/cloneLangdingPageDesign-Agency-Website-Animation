import { Wrap } from "./helpers";

const reviews = [
  { brand: "Septeo", tone: "from-[#dfe5e6] via-[#c4cfd1] to-[#aab6b9]", initial: "FW", project: "Graphic & Motion Design - AI Native Software Publisher", quote: "Smooth collaboration, right on target from the start with minimal feedback, and an extremely fast, professional production process.", name: "François Weill", role: "Marketing Director of Septeo" },
  { brand: "Swing", tone: "from-[#1b2a36] via-[#24455a] to-[#0e1720]", initial: "CW", project: "UI/UX Design - Insurance Platform", quote: "The fact that they did so many revisions and didn't care how long it took to meet the desired outcome or goal.", name: "Chris William", role: "CO-Founder at Chargeflow" },
  { brand: "Synflow", tone: "from-[#e9e2d8] via-[#d3c7b8] to-[#b7a998]", initial: "JK", project: "UI/UX Design - Fintech Platform", quote: "Great customer service, will not stop until client is satisfied, very efficient, always going above and beyond to deliver client expectations.", name: "James Kuzmanovski", role: "Founder of Synflow" },
];

function BrandLogo({ name }) {
  if (name === "Septeo") return (
    <span className="flex items-center gap-1.5 text-[#e8542f]">
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M3 14 11 4M7 16 15 6M11 18 19 8" /></svg>
      <span className="text-[26px] font-medium tracking-tight">septeo</span>
    </span>
  );
  if (name === "Swing") return (
    <span className="flex items-center gap-1.5 text-slate-900">
      <svg viewBox="0 0 24 18" className="h-4 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden><path d="M2 14 6 5l4 6 2-8 3 9 4-4 3 6" /></svg>
      <span className="text-[24px] font-bold tracking-tight">Swing</span>
    </span>
  );
  return (
    <span className="flex items-center gap-1.5 text-slate-900">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M4 14c3-6 7-9 8-11 1 2 5 5 8 11M6 16h12M9 19h6" /></svg>
      <span className="text-[24px] font-semibold tracking-tight">synflow</span>
    </span>
  );
}

function Portrait({ r }) {
  return (
    <div className={`relative aspect-square w-full shrink-0 overflow-hidden rounded-[6px] bg-gradient-to-br ${r.tone} md:w-[270px] lg:w-[300px]`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="74" r="36" fill="rgba(15,23,42,0.45)" />
        <path d="M28 200 C28 142 68 120 100 120 C132 120 172 142 172 200 Z" fill="rgba(15,23,42,0.45)" />
      </svg>
      <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-slate-700 backdrop-blur">{r.initial}</span>
      <span aria-hidden className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-lg">
        <i className="ml-1 block size-0 border-y-[8px] border-l-[13px] border-y-transparent border-l-slate-900" />
      </span>
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="bg-[linear-gradient(180deg,#e7eff9_0%,#e9f1fa_45%,#f4f8fd_100%)] pb-24 pt-24">
      <Wrap>
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[34px] font-medium leading-[1.15] tracking-[-0.02em] md:text-[46px]">
            <span className="block text-slate-400">Some of Our</span>Partners and Clients
          </h2>
          <div className="flex items-center gap-3">
            <span aria-hidden className="relative grid size-10 place-items-center rounded-full border-[5px] border-slate-900 text-[13px] font-black text-slate-900">C<i className="absolute right-[-1px] top-1/2 size-2 -translate-y-1/2 rounded-full bg-rose-500 ring-2 ring-[#e9f1fa]" /></span>
            <div className="text-[13px] leading-snug"><div className="font-semibold text-slate-900">4.9 Rating on Clutch</div><div className="text-slate-500">Top Design Agencies in Indonesia</div></div>
          </div>
        </div>

        <div className="no-scrollbar -mr-[4vw] mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3" role="region" aria-label="Client reviews">
          {reviews.map((r) => (
            <figure key={r.brand} className="flex w-[90%] shrink-0 snap-start flex-col gap-7 rounded-[10px] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] md:w-[86%] md:flex-row md:gap-10 md:p-9">
              <Portrait r={r} />
              <figcaption className="flex flex-col">
                <BrandLogo name={r.brand} />
                <p className="mt-2 text-[13px] text-slate-400">Project: {r.project}</p>
                <blockquote className="mt-6 text-[19px] font-medium leading-snug tracking-[-0.01em] text-slate-900 md:text-[24px]">“{r.quote}”</blockquote>
                <div className="mt-7 md:mt-auto">
                  <div className="text-[15px] font-semibold text-slate-900">{r.name}</div>
                  <div className="text-[13px] text-slate-400">{r.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a href="#contact" className="flex items-center gap-2 rounded-full border border-blue-400/70 bg-white/50 py-1.5 pl-2 pr-5 text-[13px] font-semibold text-blue-600 transition hover:bg-white">
            <span aria-hidden className="flex -space-x-2">
              <i className="grid size-6 place-items-center rounded-full bg-slate-300 text-[8px] font-bold text-slate-700 ring-2 ring-white">FW</i>
              <i className="grid size-6 place-items-center rounded-full bg-slate-600 text-[8px] font-bold text-white ring-2 ring-white">CW</i>
              <i className="grid size-6 place-items-center rounded-full bg-amber-200 text-[8px] font-bold text-slate-700 ring-2 ring-white">JK</i>
            </span>
            All Reviews (40+)
          </a>
        </div>

        {/* CTA */}
        <div className="reveal relative mt-16 overflow-hidden rounded-[6px] bg-white px-6 py-16 text-center md:py-20">
          <span aria-hidden className="absolute left-6 top-6 size-9 rounded-tl-md border-l border-t border-blue-100" />
          <span aria-hidden className="absolute right-6 top-6 size-9 rounded-tr-md border-r border-t border-blue-100" />
          <span aria-hidden className="absolute bottom-6 left-6 size-9 rounded-bl-md border-b border-l border-blue-100" />
          <span aria-hidden className="absolute bottom-6 right-6 size-9 rounded-br-md border-b border-r border-blue-100" />
          <span aria-hidden className="absolute -bottom-10 -left-8 size-32 rounded-[22px] border border-blue-100/80" />
          <span aria-hidden className="absolute -right-8 -top-10 size-28 rounded-[22px] border border-blue-100/80" />
          <span aria-hidden className="absolute bottom-10 left-[18%] text-lg text-blue-200">+</span>
          <span aria-hidden className="absolute right-[16%] top-10 text-lg text-blue-200">+</span>

          <h2 className="relative text-[34px] font-medium leading-[1.15] tracking-[-0.02em] text-slate-900 md:text-[48px]">Ready to <span className="text-blue-600">Discuss</span><br />Your Project?</h2>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#contact" className="rounded-full bg-blue-600 px-7 py-3 text-[15px] font-medium text-white shadow-[0_12px_28px_rgba(37,99,235,0.35)] transition hover:bg-blue-700">Start Your Project</a>
            <a href="mailto:hi@dipainhouse.com" className="rounded-full border border-blue-500/70 px-7 py-3 text-[15px] font-medium text-blue-600 transition hover:bg-blue-50">Book a Call</a>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
