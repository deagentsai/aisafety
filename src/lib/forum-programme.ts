export type City = "nairobi" | "johannesburg";

type AgendaItem = {
  time: string;
  kind: string;
  title: string;
  detail?: string;
};

export const agenda: Record<City, AgendaItem[]> = {
  nairobi: [
    {
      time: "08:30",
      kind: "Arrival",
      title: "Registration, coffee and demo floor",
      detail: "Partner booths open.",
    },
    {
      time: "09:30",
      kind: "Opening",
      title: "Why Africa needs its own AI safety evidence",
      detail: "A local research and policy perspective.",
    },
    {
      time: "10:00",
      kind: "Keynote",
      title: "Compute in Africa",
      detail: "Prof. Bitange Ndemo · NVIDIA × Cassava stage.",
    },
    {
      time: "11:00",
      kind: "Panel",
      title: "Governing AI in Kenya: safety, evidence and policy",
      detail: "Researchers, regulators and builders.",
    },
    {
      time: "13:30",
      kind: "Workshop",
      title: "Building and evaluating models",
      detail: "A hands-on developer session.",
    },
    {
      time: "15:00",
      kind: "Game",
      title: "Red-team capture the flag · Swahili edition",
      detail: "Teams of four; prizes for top findings.",
    },
    {
      time: "18:00",
      kind: "Community",
      title: "Builders’ demo night and AI × blockchain mixer",
      detail: "With Africa’s Blockchain Club.",
    },
  ],
  johannesburg: [
    { time: "08:30", kind: "Arrival", title: "Registration, rooibos coffee and the builder floor", detail: "Local startups and partner booths, Braamfontein-style." },
    { time: "09:30", kind: "Opening", title: "Mzansi’s place in global AI safety", detail: "Why South African evidence belongs in the global conversation." },
    { time: "10:00", kind: "Keynote", title: "From the mines to the models", detail: "Trustworthy AI for African industry · speaker to be announced." },
    { time: "11:00", kind: "Panel", title: "Governing AI in South Africa: POPIA, policy and practice", detail: "Regulators, researchers and founders." },
    { time: "13:30", kind: "Lab", title: "AI × blockchain trust lab", detail: "Provenance, content verification and on-chain audit trails." },
    { time: "15:00", kind: "Hackathon", title: "Safety sprint · isiZulu, Sesotho and Afrikaans red-teaming", detail: "With AI Tinkers Johannesburg; prizes for top findings." },
    { time: "18:00", kind: "Community", title: "Shisa nyama demo night and sundowner mixer", detail: "Builders’ demos with the city lights behind them." },
  ],
};

export const cityLabels: Record<City, string> = {
  nairobi: "Nairobi",
  johannesburg: "Johannesburg",
};

