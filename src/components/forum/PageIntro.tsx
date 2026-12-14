import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

export default function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => { gsap.from(".forum-page-intro__content > *", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }); }, ref);
    return () => ctx.revert();
  }, []);
  return <section ref={ref} className="forum-page-intro"><div className="forum-container forum-page-intro__content"><span className="forum-eyebrow">{eyebrow}</span><h1>{title}</h1>{children}</div></section>;
}