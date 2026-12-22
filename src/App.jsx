import { useEffect, useState } from "react";
import { NAV, useReveal } from "./components/helpers";
import Hero from "./components/Hero";
import Trusted from "./components/Trusted";
import Services from "./components/Services";
import Numbers from "./components/Numbers";
import Work from "./components/Work";
import Validated from "./components/Validated";
import Awards from "./components/Awards";
import Clients from "./components/Clients";
import Contact from "./components/Contact";

export default function App() {
  useReveal();
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-slate-900 antialiased">
      <Hero />
      <Trusted />
      <Services />
      <Numbers />
      <Work />
      <Validated />
      <Awards />
      <Clients />
      <Contact />

      {/* floating bottom nav — appears once the hero is scrolled away */}
      <nav aria-label="Quick navigation" className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-0.5 rounded-full bg-[#1b1e23]/95 p-1.5 pl-2.5 shadow-[0_18px_40px_rgba(15,23,42,0.35)] ring-1 ring-white/10 backdrop-blur transition-all duration-500 ${showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0"}`}>
        <a href="#top" aria-label="Dipa Inhouse home" className="mr-1.5 grid size-9 place-items-center rounded-[11px] bg-white text-sm font-black text-[#1b1e23]">D</a>
        <span aria-hidden className="mr-1 hidden h-6 w-px bg-white/10 sm:block" />
        {NAV.map(([l, h]) => (
          <a key={l} href={h} className="hidden rounded-full px-4 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white sm:block">{l}</a>
        ))}
        <a href="#contact" className="ml-1 flex items-center gap-2 rounded-full bg-blue-600 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white transition hover:bg-blue-500">
          <span className="grid size-6 place-items-center rounded-full bg-white text-xs text-blue-600">→</span> Start Project
        </a>
      </nav>
    </div>
  );
}
