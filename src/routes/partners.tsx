import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Cpu, FlaskConical, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/forum/PageIntro";
import gatheringImage from "@/assets/forum-gathering.png";

export const Route = createFileRoute("/partners")({
  head: () => ({ meta: [
    { title: "Partners & Investors — Africa AI Safety Forum 2027" },
    { name: "description", content: "Explore ways to support African AI safety evidence, infrastructure, compute, builders and talent through the Africa AI Safety Forum." },
    { property: "og:title", content: "Partners & Investors — Africa AI Safety Forum" },
    { property: "og:description", content: "Back research, responsible compute and African builders shaping a safer AI future." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Partners,
});

function Partners() {
  return <main className="forum-page">
    <PageIntro eyebrow="Partners & investors / build the foundations" title="Back Africa’s AI safety agenda."><p>Bring resources to the research, infrastructure and people shaping safe, aligned and useful AI.</p><div className="forum-page-intro__meta"><span>Nairobi · April 2027</span><span>Johannesburg · August 2027</span></div></PageIntro>
    <section className="forum-section forum-section--paper"><div className="forum-container"><div className="forum-section__heading"><div><span className="forum-eyebrow">Three ways forward</span><h2>Invest in the foundations, not just the spotlight.</h2></div><p>The forum connects researchers, policymakers, frontier labs and developers. Explore a contribution aligned with the work you want to strengthen.</p></div><div className="partner-pathways">{[
      { icon: FlaskConical, title: "Evidence & research", number: "01", text: "Support local evaluation, safety practice and policy grounded in African contexts.", focus: "Local-language evaluation · safety evidence · research capacity" },
      { icon: Cpu, title: "Infrastructure & compute", number: "02", text: "Bring responsible compute, open tools and technical capability into the conversation.", focus: "Compute access · open tooling · technical capability" },
      { icon: Users, title: "Builders & talent", number: "03", text: "Invest in workshops, shared projects and the next generation of African AI leaders.", focus: "Hands-on learning · builder communities · shared projects" },
    ].map(({ icon: Icon, title, number, text, focus }) => <article className="partner-pathway" key={number}><div className="partner-pathway__index"><span>{number}</span><Icon aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p><small>{focus}</small></article>)}</div></div></section>
    <section className="forum-section forum-section--forest"><div className="forum-container programme-visit"><img src={gatheringImage} alt="Researchers and builders in conversation at an African forum" loading="lazy" /><div><span className="forum-eyebrow">Start with a conversation</span><h2>What would you like to make possible?</h2><p>Partnership packages and financial terms have not been published. Share your interests with the organising team using the forum helper; the team can discuss fit and next steps.</p><ol className="partner-next"><li><span>01</span> Choose your area of interest <ArrowRight /></li><li><span>02</span> Send the team an enquiry <ArrowRight /></li><li><span>03</span> Discuss a contribution together</li></ol><Button asChild variant="ghost" className="forum-button forum-button--accent"><Link to="/programme">Explore the programme <ArrowUpRight /></Link></Button></div></div></section>
  </main>;
}