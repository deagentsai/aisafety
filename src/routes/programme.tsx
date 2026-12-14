import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, CalendarDays, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/forum/PageIntro";
import { agenda, cityLabels, type City } from "@/lib/forum-programme";
import nairobiImage from "@/assets/nairobi-evening.png";
import gatheringImage from "@/assets/forum-gathering.png";

export const Route = createFileRoute("/programme")({
  head: () => ({ meta: [
    { title: "Programme & Cities — Africa AI Safety Forum 2027" },
    { name: "description", content: "Explore the one-day draft programmes for Nairobi in April 2027 and Johannesburg in August 2027, from keynotes to multilingual safety sprints." },
    { property: "og:title", content: "Programme & Cities — Africa AI Safety Forum" },
    { property: "og:description", content: "Two one-day editions. Research, policy, workshops and builder demos in Nairobi and Johannesburg." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Programme,
});

function Programme() {
  const [city, setCity] = useState<City>("nairobi");
  const [filter, setFilter] = useState("All sessions");
  const kinds = ["All sessions", ...new Set(agenda[city].map((item) => item.kind))];
  const rows = agenda[city].filter((item) => filter === "All sessions" || item.kind === filter);
  return <main className="forum-page">
    <PageIntro eyebrow="Field programme / 2027" title="Two cities. A full day of possibility."><p>Research in the morning. Building in the afternoon. Community long after the last session.</p><div className="forum-page-intro__meta"><span><CalendarDays size={16} /> April / August 2027</span><span><Clock3 size={16} /> One day per city</span><span><MapPin size={16} /> Dates & venues to be announced</span></div></PageIntro>
    <section className="forum-section forum-section--paper"><div className="forum-container">
      <div className="programme-cities">
        {(["nairobi", "johannesburg"] as const).map((item) => <Button key={item} variant="ghost" className={`programme-city${city === item ? " is-selected" : ""}`} aria-pressed={city === item} onClick={() => { setCity(item); setFilter("All sessions"); }}>
          {item === "nairobi" ? <img src={nairobiImage} alt="Nairobi skyline at dusk" /> : <div className="programme-city__graphic" aria-hidden="true"><span>JHB</span><GitCity /></div>}
          <span className="programme-city__copy"><small>{item === "nairobi" ? "01 / Kenya · April 2027" : "02 / South Africa · August 2027"}</small><strong>{cityLabels[item]}</strong><span>{item === "nairobi" ? "Local evidence. Global conversation." : "Mzansi ideas. Builder energy."}</span></span><ArrowUpRight aria-hidden="true" />
        </Button>)}
      </div>
      <div className="programme-heading"><div><span className="forum-eyebrow">One-day draft · subject to change</span><h2>{cityLabels[city]} programme</h2></div><label className="programme-filter">Session type<select aria-label="Filter sessions" value={filter} onChange={(e) => setFilter(e.target.value)}>{kinds.map((kind) => <option key={kind}>{kind}</option>)}</select></label></div>
      <div className="forum-agenda-list" aria-live="polite">{rows.map((item) => <article className="forum-agenda-row programme-row" key={`${city}-${item.time}`}><time className="forum-agenda-time">{item.time}</time><div><span className="forum-agenda-kind">{item.kind}</span><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight aria-hidden="true" /></article>)}</div>
      <p className="programme-note">All times are local. Exact dates, venues and the final programme will be announced when confirmed.</p>
    </div></section>
    <section className="forum-section forum-section--forest"><div className="forum-container programme-visit"><img src={gatheringImage} alt="An African research community gathered for a forum discussion" loading="lazy" /><div><span className="forum-eyebrow">Before you travel</span><h2>A place in the conversation.</h2><p>Registration, ticket prices, travel support, accessibility arrangements and visa information have not yet been published. Ask the organising team about your plans through the forum helper.</p><Button asChild variant="ghost" className="forum-button forum-button--outline"><Link to="/ai-lab">Explore the AI lab <ArrowUpRight /></Link></Button></div></div></section>
  </main>;
}

function GitCity() { return <div className="programme-city__lines"><i /><i /><i /><i /><i /></div>; }