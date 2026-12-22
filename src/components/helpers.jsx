import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export const NAV = [["Work", "#work"], ["Services", "#services"], ["About", "#about"], ["Blog", "#contact"]];

export const Wrap = ({ children, className = "" }) => (
  <div className={`mx-auto w-[min(1180px,92%)] ${className}`}>{children}</div>
);

export const LogoMark = ({ className = "size-8" }) => (
  <span aria-hidden className={`grid shrink-0 place-items-center rounded-[11px] bg-gradient-to-br from-sky-400 to-blue-700 font-black leading-none text-white ${className}`}>D</span>
);

const BRANCH = [[25, 41, -35], [29, 36, -50], [31, 30, -30], [32, 24, -10], [31, 18, 10], [28, 12, 30], [24, 7, 55], [20, 4, 75]];
const Branch = () => BRANCH.map(([x, y, r], i) => (
  <ellipse key={i} cx={x} cy={y} rx="2.2" ry="5" transform={`rotate(${r} ${x} ${y})`} />
));
export const Laurel = ({ className = "" }) => (
  <svg viewBox="0 0 44 46" className={className} aria-hidden fill="currentColor">
    <Branch /><g transform="translate(44 0) scale(-1 1)"><Branch /></g>
  </svg>
);

/* small icon set for award cards + lighthouse metrics */
export const Icon = ({ name, className = "size-6" }) => {
  const paths = {
    thumb: <path d="M7 10v9M7 19H4V10h3m0 0 4-7a2 2 0 0 1 3 2v4h6a2 2 0 0 1 2 2.3l-1.2 6.5A2 2 0 0 1 18.8 19H7" />,
    timer: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2.5M9 2h6" /></>,
    bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
    pin: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
    play: <path d="M8 5v14l11-7Z" />,
    chat: <path d="M4 5h16v11H9l-5 4V5Z" />,
    check: <path d="m5 12 4.5 4.5L19 7" />,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
};
