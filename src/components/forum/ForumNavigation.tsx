import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BrandMark() {
  return <span className="forum-mark" aria-hidden="true"><span /><span /><span /><span /></span>;
}

export function ForumNavigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="forum-header">
      <Link to="/" className="forum-brand" aria-label="Africa AI Safety Forum home" onClick={close}>
        <BrandMark /><span className="forum-brand__text">Africa AI Safety Forum<small>Hosted by 4 PILLS AI</small></span>
      </Link>
      <Button variant="ghost" size="icon" className="forum-menu-button min-[741px]:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="forum-navigation" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>
      <nav id="forum-navigation" aria-label="Main navigation" className={`forum-nav${open ? " is-open" : ""}`}>
        <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-current" }} onClick={close}>The forum</Link>
        <Link to="/programme" activeProps={{ className: "is-current" }} onClick={close}>Programme</Link>
        <Link to="/ai-lab" activeProps={{ className: "is-current" }} onClick={close}>AI lab</Link>
        <Link to="/partners" activeProps={{ className: "is-current" }} onClick={close}>Partners</Link>
      </nav>
      <Button asChild variant="ghost" className="forum-button forum-button--accent max-[740px]:hidden"><Link to="/programme" onClick={close}>Plan your visit <ArrowUpRight aria-hidden="true" /></Link></Button>
    </header>
  );
}

export function ForumFooter() {
  return <footer className="forum-footer"><div className="forum-container forum-footer__inner">
    <div className="forum-footer__host"><BrandMark /><p>Africa AI Safety Forum<small>Hosted by 4 PILLS AI · 2027</small></p></div>
    <nav className="forum-footer__links" aria-label="Footer navigation"><Link to="/">The forum</Link><Link to="/programme">Programme</Link><Link to="/ai-lab">AI lab</Link><Link to="/partners">Partnerships</Link></nav>
  </div></footer>;
}