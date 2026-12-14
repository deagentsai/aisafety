import { createFileRoute } from "@tanstack/react-router";
import ForumExperience from "@/components/forum/ForumExperience";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Africa AI Safety Forum" },
      {
        name: "description",
        content:
          "A two-city African forum bringing researchers, policymakers and builders together to shape safe, aligned and useful AI.",
      },
      { property: "og:title", content: "Africa AI Safety Forum 2027" },
      {
        property: "og:description",
        content:
          "Two cities. One continent. Join researchers, policymakers and builders shaping a safer AI future in Africa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <ForumExperience />;
}
