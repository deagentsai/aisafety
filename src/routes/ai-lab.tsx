import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BrainCircuit, Database, Languages, ShieldCheck, UserCheck, ScanSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import AgentWorkflow from "@/components/forum/AgentWorkflow";
import PageIntro from "@/components/forum/PageIntro";
import researcherImage from "@/assets/forum-researcher.png";

export const Route = createFileRoute("/ai-lab")({
  head: () => ({ meta: [
    { title: "AI Lab & Agentic Workflows — Africa AI Safety Forum" },
    { name: "description", content: "Explore an interactive agentic workflow simulation, human review checkpoints, multilingual evaluation and AI safety concepts at the Africa AI Safety Forum." },
    { property: "og:title", content: "AI Lab — Africa AI Safety Forum" },
    { property: "og:description", content: "Follow AI agents from brief to safety evaluation, with a human checkpoint before the final report." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: AiLab,
});

const concepts = [
  { icon: BrainCircuit, number: "01", title: "Agentic workflows", text: "A planner breaks a goal into tasks. Specialist agents work on each task, share evidence and hand the result to a reviewer." },
  { icon: Database, number: "02", title: "Grounded answers", text: "Retrieval brings relevant source material into a model’s context. Good evidence matters as much as a fluent answer." },
  { icon: Languages, number: "03", title: "Multilingual evaluation", text: "A model that works in English can still fail in Swahili or isiZulu. Local-language tests expose gaps that aggregate scores can hide." },
  { icon: ShieldCheck, number: "04", title: "Adversarial testing", text: "Red teams probe unsafe behaviour, prompt injection and misuse. Finding a failure is evidence to improve a system, not a reason to hide it." },
  { icon: UserCheck, number: "05", title: "Human oversight", text: "People set boundaries, review uncertainty and decide when an agent must stop. Automation should not erase accountability." },
  { icon: ScanSearch, number: "06", title: "Traceable decisions", text: "Source records and evaluation traces help reviewers understand a result. A confident answer is not a substitute for an audit trail." },
];

function AiLab() {
  return <main className="forum-page">
    <PageIntro eyebrow="AI lab / research meets practice" title="Agentic AI. Accountable by design."><p>More capability needs better checks. Follow a multi-agent evaluation from the first brief to a human-reviewed report.</p><div className="forum-page-intro__meta"><span><BrainCircuit size={16} /> Plan</span><span><ScanSearch size={16} /> Test</span><span><UserCheck size={16} /> Review</span></div></PageIntro>
    <section className="forum-section forum-section--forest ai-lab-stage"><div className="forum-container"><div className="lab-section-label"><span className="forum-eyebrow">Workflow experiment</span><span>Sample cases / educational demonstration</span></div><AgentWorkflow /></div></section>
    <section className="forum-section forum-section--paper"><div className="forum-container"><div className="forum-section__heading"><div><span className="forum-eyebrow">Beyond the buzzwords</span><h2>What makes a system worth trusting?</h2></div><p>These are AI concepts to explore, not confirmed sessions or claims about a deployed system. The forum’s draft programme brings related questions into hands-on workshops and safety games.</p></div><div className="lab-concepts">{concepts.map(({ icon: Icon, number, title, text }) => <article className="lab-concept" key={number}><div><Icon aria-hidden="true" /><span>{number}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="forum-section forum-section--warm"><div className="forum-container programme-visit"><img src={researcherImage} alt="An African AI researcher at work" loading="lazy" /><div><span className="forum-eyebrow">African context is not an edge case</span><h2>Test where it matters.</h2><p>Language, culture and local needs change what useful and safe AI looks like. Nairobi’s draft includes Swahili red-teaming; Johannesburg’s safety sprint explores isiZulu, Sesotho and Afrikaans.</p><Button asChild variant="ghost" className="forum-button forum-button--dark"><Link to="/programme">Find it in the programme <ArrowUpRight /></Link></Button></div></div></section>
  </main>;
}