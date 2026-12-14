import { useEffect, useRef, useState } from "react";
import type React from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CircleDot,
  Cpu,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Button } from "@/components/ui/button";
import gatheringImage from "@/assets/forum-gathering.png";
import researcherImage from "@/assets/forum-researcher.png";
import nairobiImage from "@/assets/nairobi-evening.png";
import { agenda, cityLabels, type City } from "@/lib/forum-programme";
import { BrandMark } from "./ForumNavigation";
import AgentWorkflow from "./AgentWorkflow";

type Track = {
  number: string;
  icon: LucideIcon;
  title: string;
  detail: string;
};

const posterSources = [gatheringImage, researcherImage, nairobiImage];

const shardShapes = [
  "polygon(2% 1%, 95% 0%, 100% 92%, 4% 100%)",
  "polygon(0% 5%, 97% 0%, 92% 100%, 3% 91%)",
  "polygon(5% 0%, 100% 7%, 95% 96%, 0% 100%)",
  "polygon(0% 10%, 92% 0%, 100% 95%, 7% 100%)",
];

const posterPieces = Array.from({ length: 12 }, (_, index) => {
  const column = index % 3;
  const row = Math.floor(index / 3);
  const shape = shardShapes[(index + row) % shardShapes.length] ?? shardShapes[0] ?? "";

  return {
    id: `piece-${index + 1}`,
    left: `${(column / 3) * 100}%`,
    top: `${(row / 4) * 100}%`,
    width: `${100 / 3}%`,
    height: "25%",
    source: posterSources[column] ?? posterSources[0] ?? "",
    backgroundPosition: `${column * 50}% ${(row / 3) * 100}%`,
    clipPath: shape,
  };
});

const tracks: Track[] = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "AI safety",
    detail: "Evaluation, red-teaming and misuse testing rooted in African languages and settings.",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI alignment",
    detail: "Making models pursue the goals and values of the communities they serve.",
  },
  {
    number: "03",
    icon: CircleDot,
    title: "Progress towards SSI",
    detail: "Where safe superintelligence research stands, and what Africa needs from it.",
  },
  {
    number: "04",
    icon: Cpu,
    title: "AI for humanity",
    detail: "Practical, responsible AI for healthcare, agriculture, education and finance.",
  },
];

function waitForImage(source: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    const finish = () => resolve();
    image.onload = finish;
    image.onerror = finish;
    image.src = source;
    if (image.complete) finish();
  });
}

export default function ForumExperience() {
  const [agendaCity, setAgendaCity] = useState<City>("nairobi");
  const [introComplete, setIntroComplete] = useState(false);
  const experienceRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let timeline: gsap.core.Timeline | undefined;

    const startIntro = async () => {
      await Promise.all([document.fonts.ready, ...posterSources.map(waitForImage)]);
      if (cancelled) return;

      const poster = posterRef.current;
      const loader = loaderRef.current;
      const identity = identityRef.current;
      const pieces = poster ? Array.from(poster.querySelectorAll<HTMLElement>(".poster-piece")) : [];

      if (!loader || !identity || pieces.length === 0) {
        setIntroComplete(true);
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(pieces, { autoAlpha: 1, x: 0, y: 0, rotation: 0, scale: 1 });
        gsap.set(identity, { autoAlpha: 1, y: 0, scale: 1 });
        gsap.set(loader, { autoAlpha: 0 });
        setIntroComplete(true);
        return;
      }

      gsap.set(pieces, {
        autoAlpha: 0,
        x: (index) => (index % 2 === 0 ? -1 : 1) * gsap.utils.random(170, 390),
        y: (index) => (index % 3 === 0 ? -1 : 1) * gsap.utils.random(160, 360),
        rotation: (index) => (index % 2 === 0 ? -1 : 1) * gsap.utils.random(18, 46),
        scale: 0.72,
      });
      gsap.set(identity, { autoAlpha: 0, y: 18, scale: 0.96, transformOrigin: "50% 50%" });

      timeline = gsap.timeline({
        onComplete: () => setIntroComplete(true),
      });
      timeline.to(
        pieces,
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 1.25,
          stagger: { each: 0.045, from: "random" },
          ease: "back.out(1.12)",
        },
        0.12,
      );
      timeline.to(loader, { autoAlpha: 0, duration: 0.82, ease: "power2.inOut" }, 0.2);
      timeline.to(
        identity,
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.5)" },
        1.08,
      );
    };

    void startIntro();

    return () => {
      cancelled = true;
      timeline?.kill();
    };
  }, []);

  useEffect(() => {
    if (!introComplete || !experienceRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".forum-section__heading, .forum-agenda-head, .forum-speaker, .forum-closing").forEach((el) => {
        gsap.from(el, { y: 60, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".forum-theme-grid, .forum-cities-grid, .forum-opportunity-list, .forum-stats").forEach((grid) => {
        gsap.from(grid.children, {
          y: 80, rotation: (i) => (i % 2 ? 3 : -3), autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.3)",
          scrollTrigger: { trigger: grid, start: "top 82%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".forum-stat strong").forEach((el) => {
        const target = Number(el.dataset["count"] ?? el.textContent ?? 0);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target, duration: 1.6, ease: "power2.out",
          onUpdate: () => { el.textContent = String(Math.round(counter.v)).padStart(2, "0"); },
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      gsap.utils.toArray<HTMLElement>(".forum-manifesto__word").forEach((word) => {
        gsap.fromTo(word, { opacity: 0.12 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: word, start: "top 80%", end: "top 45%", scrub: true } });
      });
      gsap.to(".forum-shard-float", {
        yPercent: (i) => (i % 2 ? -60 : -120), rotation: (i) => (i % 2 ? 40 : -30), ease: "none",
        scrollTrigger: { trigger: ".forum-manifesto", start: "top bottom", end: "bottom top", scrub: true },
      });
    }, experienceRef);
    return () => ctx.revert();
  }, [introComplete]);

  const handleTilt = (event: React.PointerEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };


  return (
    <div ref={experienceRef} className="forum-page">
      <div
        ref={loaderRef}
        className={`forum-loader${introComplete ? " is-dismissed" : ""}`}
        role="status"
        aria-live="polite"
        aria-hidden={introComplete}
      >
        <div className="forum-loader__content">
          <div className="forum-loader__brand">
            <BrandMark />
            <span>4 PILLS AI</span>
          </div>
          <p className="forum-loader__message">A continent-wide conversation is coming together.</p>
          <div className="forum-loader__rule" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>

      <main>
        <section className="forum-hero" aria-labelledby="forum-title">
          <div className="forum-container forum-hero__grid">
            <div className="forum-hero__content">
              <span className="forum-eyebrow">Two cities · One continent · 2027</span>
              <h1 id="forum-title">Africa AI Safety Forum</h1>
              <p className="forum-hero__copy">
                Safety, alignment and the real benefits of AI — debated, built and tested with
                Africa’s researchers, policymakers and developers.
              </p>
              <div className="forum-hero__actions">
                <Button asChild variant="ghost" className="forum-button forum-button--accent">
                  <a href="#cities">
                    Find your city <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Link className="forum-inline-link" to="/programme">
                  Explore the draft agenda <ArrowDownRight aria-hidden="true" />
                </Link>
              </div>
              <p className="forum-hero__footnote">Nairobi · April 2027 &nbsp; / &nbsp; Johannesburg · August 2027</p>
            </div>

            <div className="forum-poster-wrap">
              <div
                ref={posterRef}
                className="forum-poster-board"
                aria-label="A poster collage of forum attendees, an African AI researcher and Nairobi at dusk"
              >
                {posterPieces.map((piece) => (
                  <div
                    key={piece.id}
                    className="poster-piece"
                    aria-hidden="true"
                    style={{
                      left: piece.left,
                      top: piece.top,
                      width: piece.width,
                      height: piece.height,
                      backgroundImage: `url(${piece.source})`,
                      backgroundPosition: piece.backgroundPosition,
                      backgroundSize: "300% 400%",
                      clipPath: piece.clipPath,
                    }}
                  />
                ))}
                <div className="forum-poster__topline">Safety · alignment · African context</div>
                <div className="forum-poster__edition">Field notes / 2027</div>
                <div ref={identityRef} className="forum-poster__identity">
                  <h2>AI safety, made here.</h2>
                  <p>Nairobi<br />Johannesburg</p>
                </div>
              </div>
              <div className="forum-hero__index">
                <span>01 / Africa</span>
                <span>Research · policy · practice</span>
              </div>
            </div>
          </div>
        </section>

        <div className="forum-marquee" aria-hidden="true">
          <div className="forum-marquee__track">
            {[0, 1].map((n) => (
              <span key={n}>
                Nairobi ◆ Johannesburg ◆ Evaluations ◆ Alignment ◆ Compute ◆ Policy ◆ Builders ◆ Safety games ◆
              </span>
            ))}
          </div>
        </div>

        <section id="purpose" className="forum-section forum-section--paper">
          <div className="forum-container">
            <div className="forum-section__heading">
              <div>
                <span className="forum-eyebrow">About the forum</span>
                <h2>Africa’s voice in how AI is made safe.</h2>
              </div>
              <div>
                <p>
                  Much AI safety work happens far from the people it affects here. This forum brings
                  researchers, policymakers, frontier labs and developers together to set an African
                  agenda for safe, aligned and useful AI.
                </p>
                <p className="forum-section__intro">
                  Expect keynotes, panels, hands-on workshops, safety games and virtual sessions —
                  alongside builder demos in both cities.
                </p>
              </div>
            </div>
            <div className="forum-stats" aria-label="Forum at a glance">
              <div className="forum-stat"><strong>02</strong><span>cities across East and Southern Africa</span></div>
              <div className="forum-stat"><strong>06</strong><span>ways to take part, from research to demos</span></div>
              <div className="forum-stat"><strong>01</strong><span>shared agenda for safe, useful AI</span></div>
            </div>
          </div>
        </section>

        <section id="themes" className="forum-section forum-section--warm">
          <div className="forum-container">
            <div className="forum-section__heading">
              <div>
                <span className="forum-eyebrow">What we’ll put to work</span>
                <h2>Hard questions. Grounded answers.</h2>
              </div>
              <p>
                From model evaluation to everyday use, the programme connects technical safety work
                to the places and communities it should serve.
              </p>
            </div>
            <div className="forum-theme-grid">
              {tracks.map(({ number, icon: Icon, title, detail }) => (
                <article className="forum-theme" key={number} onPointerMove={handleTilt}>
                  <div className="forum-theme__head">
                    <span>{number}</span>
                    <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="forum-manifesto" aria-label="Our conviction">
          <span className="forum-shard-float forum-shard-float--a" aria-hidden="true" />
          <span className="forum-shard-float forum-shard-float--b" aria-hidden="true" />
          <span className="forum-shard-float forum-shard-float--c" aria-hidden="true" />
          <div className="forum-container">
            <p className="forum-manifesto__text">
              {"The future of AI will be written by those in the room. We are making sure Africa holds the pen."
                .split(" ")
                .map((word, i) => (
                  <span className="forum-manifesto__word" key={i}>{word} </span>
                ))}
            </p>
          </div>
        </section>

        <section className="forum-section forum-section--forest">
          <div className="forum-container">
            <div className="forum-section__heading"><div><span className="forum-eyebrow">Inside the AI lab</span><h2>Agents move fast. Safety stays in the loop.</h2></div><div><p>Explore how a planner, research agent and safety reviewer can work together — with a human checkpoint before the final report.</p><Button asChild variant="ghost" className="forum-button forum-button--outline mt-5"><Link to="/ai-lab">Enter the AI lab <ArrowUpRight aria-hidden="true" /></Link></Button></div></div>
            <AgentWorkflow />
          </div>
        </section>

        <section id="cities" className="forum-section forum-section--forest">
          <div className="forum-container">
            <div className="forum-section__heading">
              <div>
                <span className="forum-eyebrow">Two editions · 2027</span>
                <h2>Two cities. One continent.</h2>
              </div>
              <p>
                Nairobi and Johannesburg host distinct local conversations, joined by a shared
                commitment to safer, more useful AI. Exact dates and venues are still to be confirmed.
              </p>
            </div>

            <div className="forum-cities-grid">
              <article className="forum-city" id="nairobi">
                <span className="forum-city__edition">Edition 01 · April 2027</span>
                <h3>Nairobi</h3>
                <span className="forum-city__country">Nairobi, Kenya</span>
                <div className="forum-city__details">
                  <p>Confirmed keynote: Prof. Bitange Ndemo on compute in Africa.</p>
                  <p>Venue and exact dates to be announced.</p>
                </div>
                <Button asChild variant="ghost" className="forum-button forum-button--accent">
                  <a href="#agenda" onClick={() => setAgendaCity("nairobi")}>
                    View Nairobi draft <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </article>

              <article className="forum-city" id="johannesburg">
                <span className="forum-city__edition">Edition 02 · August 2027</span>
                <h3>Johannesburg</h3>
                <span className="forum-city__country">Johannesburg, South Africa</span>
                <div className="forum-city__details">
                  <p>One day of builder demos, a trust lab and a multilingual safety hackathon.</p>
                  <p>Venue and exact dates to be announced.</p>
                </div>
                <Button asChild variant="ghost" className="forum-button forum-button--outline">
                  <a href="#agenda" onClick={() => setAgendaCity("johannesburg")}>
                    View Johannesburg draft <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </article>
            </div>
          </div>
        </section>

        <section id="agenda" className="forum-section forum-section--paper">
          <div className="forum-container">
            <div className="forum-agenda-head">
              <div>
                <span className="forum-eyebrow">Programme preview</span>
                <h2>Make room for ideas — and the work.</h2>
              </div>
              <div className="forum-agenda-tabs" role="tablist" aria-label="Choose a city programme">
                {(["nairobi", "johannesburg"] as const).map((city) => (
                  <Button
                    key={city}
                    variant="ghost"
                    className={`forum-agenda-tab${agendaCity === city ? " is-active" : ""}`}
                    role="tab"
                    id={`${city}-tab`}
                    aria-selected={agendaCity === city}
                    aria-controls="forum-agenda-panel"
                    onClick={() => setAgendaCity(city)}
                  >
                    {cityLabels[city]}
                  </Button>
                ))}
              </div>
            </div>

            <div
              id="forum-agenda-panel"
              role="tabpanel"
              aria-labelledby={`${agendaCity}-tab`}
              tabIndex={0}
            >
              <div className="forum-agenda-label">
                <span>{cityLabels[agendaCity]} · One-day draft</span>
                <span>Times and sessions may change</span>
              </div>
              <div className="forum-agenda-list">
                {agenda[agendaCity].map((item) => (
                  <article className="forum-agenda-row" key={`${agendaCity}-${item.time}-${item.title}`}>
                    <time className="forum-agenda-time">{item.time}</time>
                    <div>
                      <span className="forum-agenda-kind">{item.kind}</span>
                      <h3>{item.title}</h3>
                      {item.detail ? <p>{item.detail}</p> : null}
                    </div>
                  </article>
                ))}
              </div>
              <p className="forum-agenda-note">
                Full programme details, exact dates and venues will be announced as they are confirmed.
              </p>
            </div>
          </div>
        </section>

        <section className="forum-section forum-section--warm" aria-labelledby="keynote-title">
          <div className="forum-container">
            <article className="forum-speaker">
              <div className="forum-speaker__monogram" aria-hidden="true">BN</div>
              <div className="forum-speaker__copy">
                <span className="forum-eyebrow">Nairobi · confirmed keynote</span>
                <h2 id="keynote-title">Compute in Africa</h2>
                <div className="forum-speaker__role">Prof. Bitange Ndemo · University of Nairobi</div>
                <p>
                  Professor of Entrepreneurship at the University of Nairobi and former Permanent
                  Secretary in Kenya’s Ministry of Information and Communications. The opening
                  keynote looks at what it will take for Africa to build — not just rent — the compute
                  behind AI.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section id="partnership" className="forum-section forum-section--forest">
          <div className="forum-container forum-partnership">
            <div className="forum-partnership__copy">
              <span className="forum-eyebrow">For investors & partners</span>
              <h2>Back work that matters on the ground.</h2>
              <p>
                Help strengthen African AI safety research, shared infrastructure and the people
                building responsible systems. The forum creates a place for funders and industry to
                meet the researchers, policymakers and builders shaping that work.
              </p>
              <Button asChild variant="ghost" className="forum-button forum-button--accent">
                <Link to="/partners">
                  Explore partnership pathways <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div id="partnership-pathways" className="forum-opportunity-list">
              <article className="forum-opportunity">
                <span className="forum-opportunity__number">01</span>
                <div>
                  <h3>Evidence and research</h3>
                  <p>Support local evaluation, safety practice and policy grounded in African contexts.</p>
                </div>
              </article>
              <article className="forum-opportunity">
                <span className="forum-opportunity__number">02</span>
                <div>
                  <h3>Infrastructure and compute</h3>
                  <p>Bring responsible compute, open tools and technical capability into the conversation.</p>
                </div>
              </article>
              <article className="forum-opportunity">
                <span className="forum-opportunity__number">03</span>
                <div>
                  <h3>Builders and talent</h3>
                  <p>Invest in workshops, shared projects and the next generation of African AI leaders.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="attendance" className="forum-section forum-section--paper">
          <div className="forum-container forum-closing">
            <div>
              <span className="forum-eyebrow">Join the conversation</span>
              <h2>Be part of the work shaping what comes next.</h2>
              <p>
                Registration details will follow once dates and venues are confirmed. Choose a city to
                explore the draft programme in the meantime.
              </p>
            </div>
            <Button asChild variant="ghost" className="forum-button forum-button--dark">
              <a href="#cities">
                Explore the two cities <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>
      </main>

    </div>
  );
}