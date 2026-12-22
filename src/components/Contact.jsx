import { useState } from "react";
import { Wrap, LogoMark, NAV } from "./helpers";

const input = "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
const label = "block text-sm text-slate-500";

export default function Contact() {
  const [budget, setBudget] = useState("10K - 20K");
  const [sent, setSent] = useState(false);

  return (
    <footer id="contact" className="bg-white pb-32 pt-20">
      <Wrap>
        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          <div className="reveal">
            <h2 className="text-[38px] font-medium leading-[1.18] tracking-[-0.02em] text-slate-900 md:text-[50px]">
              <span className="block">Crafting User-</span><span className="block">Friendly Products</span><span className="block">Aesthetically</span>
            </h2>
            <nav className="mt-10 flex flex-wrap gap-7 text-[15px]" aria-label="Footer">
              {[["Home", "#top"], ...NAV].map(([l, h], i) => (
                <a key={l} href={h} className={i === 0 ? "font-medium text-slate-900" : "text-slate-500 transition hover:text-blue-600"}>{l}</a>
              ))}
            </nav>
            <p className="mt-20 max-w-[430px] text-[15px] leading-relaxed text-slate-500">
              Dipa Inhouse is a digital product design agency based in Indonesia, serving clients worldwide. We specialise in UI/UX design, web development, logo and branding, illustration and motion design for SaaS, fintech, crypto and e-commerce products.
            </p>
          </div>

          <form className="reveal" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <h3 className="text-[22px] font-semibold tracking-tight text-slate-900">Hi, Let’s Talk</h3>
            <p className="mt-1 text-sm text-slate-400">We will respond to you within 24 hours.</p>
            {sent ? (
              <p role="status" className="mt-8 rounded-xl bg-blue-50 px-5 py-4 font-medium text-blue-700">✓ Thanks! We’ll reply within 24 hours.</p>
            ) : (
              <>
                <label className={`mt-7 ${label}`}>Full Name<input required placeholder="Full Name" className={input} /></label>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className={label}>Email Address<input required type="email" placeholder="Email Address" className={input} /></label>
                  <label className={label}>Phone Number
                    <span className="relative mt-2 block">
                      <span aria-hidden className="absolute left-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5 text-sm text-slate-600"><span className="relative block h-3 w-[18px] overflow-hidden rounded-[2px] bg-[repeating-linear-gradient(180deg,#ef4444_0_1px,#ffffff_1px_2.4px)]"><span className="absolute left-0 top-0 h-2 w-2 bg-[#1d4ed8]" /></span>+1 <span className="text-slate-400">⌄</span></span>
                      <input type="tel" placeholder="823 890 015" className={`${input} mt-0 pl-[5.4rem]`} />
                    </span>
                  </label>
                </div>
                <label className={`mt-5 ${label}`}>Company<input placeholder="Your Company" className={input} /></label>
                <fieldset className="mt-5">
                  <legend className={label}>Do you have a defined budget?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {["< 10K", "10K - 20K", "20K - 50K", "50K +"].map((b) => (
                      <button key={b} type="button" onClick={() => setBudget(b)} aria-pressed={budget === b}
                        className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${budget === b ? "border border-blue-600 bg-blue-50 text-blue-700" : "border border-slate-200 text-slate-600 hover:border-blue-400"}`}>{b}</button>
                    ))}
                  </div>
                </fieldset>
                <label className={`mt-5 ${label}`}>Details that you would like to share<textarea rows={4} placeholder="Describe your challenges..." className={`${input} resize-none`} /></label>
                <button className="mt-6 rounded-full bg-blue-600 px-6 py-3 text-[15px] font-semibold text-white shadow-[0_10px_25px_rgba(37,99,235,0.35)] transition hover:bg-blue-700">Start Project</button>
              </>
            )}
          </form>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-slate-100 pt-7">
          <a href="#top" className="flex items-center gap-2.5 text-[15px] font-extrabold tracking-[0.16em] text-slate-900"><LogoMark /> DIPA INHOUSE</a>
          <span className="text-sm text-slate-400">© Dipa 2026. All rights reserved.</span>
          <nav className="flex gap-6 text-sm font-medium text-slate-800" aria-label="Social">
            {["Dribbble", "Instagram", "Clutch", "X"].map((s, i) => (
              <a key={s} href="#top" className={i === 0 ? "underline underline-offset-4 hover:text-blue-600" : "hover:text-blue-600"}>{s}</a>
            ))}
          </nav>
        </div>
      </Wrap>
    </footer>
  );
}
