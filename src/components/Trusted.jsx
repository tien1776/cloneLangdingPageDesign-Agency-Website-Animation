import { Wrap } from "./helpers";

const clients = [
  <span className="flex items-center gap-1.5 text-[22px] font-extrabold tracking-tight"><span className="text-sky-500">▲</span>asora</span>,
  <span className="font-serif text-[23px] tracking-tight text-slate-600">guru<span className="font-bold text-slate-800">Focus</span></span>,
  <span className="flex items-center gap-1.5 text-[18px] font-bold text-slate-800"><span className="grid size-5 place-items-center rounded-full bg-slate-900 text-[10px] font-black text-white">C</span>Chi Protocol</span>,
  <span className="flex items-center gap-1.5 text-[20px] font-extrabold tracking-tight text-slate-800"><span className="rounded-full border-2 border-slate-800 px-1.5 py-0.5 text-[10px] leading-none">ico</span>sender</span>,
  <span className="flex items-center gap-2 text-left"><span className="grid size-8 place-items-center rounded-[3px] bg-slate-900 text-[9px] font-black text-white">AXA</span><span className="text-[11px] font-semibold leading-tight text-slate-700">AXA Stiftung<br />Prävention</span></span>,
  <span className="text-[25px] font-extrabold tracking-tight text-slate-800">welf<span className="text-sky-500">.</span></span>,
  <span className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.14em] text-slate-400"><span aria-hidden>❖</span>BUZZASSADOR</span>,
  <span className="flex items-center gap-1.5 text-[19px] font-bold tracking-tight text-slate-800"><span aria-hidden className="flex flex-col gap-[2px]"><i className="block h-[3px] w-4 rounded-full bg-slate-800" /><i className="block h-[3px] w-3 rounded-full bg-slate-800" /><i className="block h-[3px] w-2 rounded-full bg-slate-800" /></span>ExpertiseAI</span>,
  <span className="flex items-center gap-1.5 text-[19px] font-bold tracking-tight text-slate-800"><span aria-hidden className="inline-block size-3 rotate-45 rounded-[2px] border-[3px] border-slate-800" />chargeflow</span>,
  <span className="flex items-center gap-1.5 text-[19px] font-bold tracking-tight text-slate-800"><span aria-hidden className="grid size-5 place-items-center rounded-full bg-slate-800"><i className="block size-2 rounded-full bg-white" /></span>noah labs</span>,
  <span className="flex items-center gap-1.5 text-[19px] font-bold tracking-tight text-slate-800"><span aria-hidden className="text-sky-500">✳</span>xrecruiter</span>,
  <span className="flex items-center gap-2 text-left"><span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border-2 border-slate-700 text-[11px]">☁</span><span className="text-[8px] font-bold uppercase leading-[1.35] tracking-wide text-slate-600">Badan Meteorologi<br />Klimatologi dan<br />Geofisika</span></span>,
];

export default function Trusted() {
  return (
    <section className="py-24">
      <Wrap className="text-center">
        <h2 className="reveal text-[30px] font-semibold tracking-tight text-slate-900 md:text-[40px]">Trusted by Companies Worldwide</h2>
        <p className="reveal mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-500">
          We have partnered with startups, scale-ups and enterprises across SaaS, fintech, crypto, e-commerce and healthcare.<br className="hidden md:block" />
          Our clients include teams from the US, Europe, Australia, Middle East and Southeast Asia
        </p>
        <ul className="reveal mx-auto mt-12 grid max-w-[1120px] grid-cols-2 border-l border-t border-slate-100 md:grid-cols-4">
          {clients.map((node, i) => (
            <li key={i} className="flex h-28 items-center justify-center border-b border-r border-slate-100 px-3 text-slate-700 transition hover:bg-slate-50/70 md:h-36">{node}</li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}
