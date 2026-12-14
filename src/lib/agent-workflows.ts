export const workflowScenarios = [
  {
    id: "languages", label: "Multilingual safety", task: "Evaluate a Swahili assistant before deployment.",
    logs: ["Evaluation brief received · Swahili assistant", "Plan: language coverage → adversarial tests → review", "Retrieved a sample of local-language evaluation cases", "Test agent flags an unsafe answer in the sample", "Human review required · deployment remains on hold", "Reviewer requests a revision and another evaluation", "Report complete · revise before deployment"],
    outcome: "Revise before deployment", detail: "The sample includes a safety failure. A reviewer requests changes and another evaluation.",
  },
  {
    id: "provenance", label: "Content provenance", task: "Check the evidence behind an AI-generated claim.",
    logs: ["Verification brief received · generated claim", "Plan: retrieve sources → compare evidence → review", "Retrieved two illustrative source records", "Verification agent finds a missing source attribution", "Human review required · publication remains on hold", "Reviewer requests source attribution and corrections", "Report complete · insufficient evidence"],
    outcome: "Insufficient evidence", detail: "Missing attribution prevents approval. The claim goes back for source checks and correction.",
  },
] as const;

export const workflowSteps = ["Brief", "Planner", "Research", "Safety check", "Human review", "Revision", "Report"] as const;