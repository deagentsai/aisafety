import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import AgentWorkflow from "@/components/forum/AgentWorkflow";

afterEach(() => { cleanup(); vi.useRealTimers(); });
async function advanceSteps(count: number) {
  for (let index = 0; index < count; index++) await act(async () => { vi.advanceTimersByTime(1100); });
}

describe("Agent workflow simulation", () => {
  it("stops at human review and only completes after a revision request", async () => {
    vi.useFakeTimers();
    render(<AgentWorkflow />);
    fireEvent.click(screen.getByRole("button", { name: "Run workflow" }));
    await advanceSteps(5);
    expect(screen.getByRole("button", { name: "Request revision" })).toBeEnabled();
    await advanceSteps(4);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Request revision" }));
    await advanceSteps(2);
    expect(screen.getByRole("status")).toHaveTextContent("Revise before deployment");
  });

  it("pauses progression and resets when the scenario changes", async () => {
    vi.useFakeTimers();
    render(<AgentWorkflow />);
    fireEvent.click(screen.getByRole("button", { name: "Run workflow" }));
    await advanceSteps(2);
    fireEvent.click(screen.getByRole("button", { name: "Pause" }));
    await advanceSteps(3);
    expect(screen.getByRole("log").querySelectorAll("p")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Content provenance" }));
    expect(screen.getByRole("button", { name: "Run workflow" })).toBeEnabled();
    expect(screen.getByRole("log").querySelectorAll("p")).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Run workflow" }));
    await advanceSteps(5);
    fireEvent.click(screen.getByRole("button", { name: "Request revision" }));
    await advanceSteps(2);
    expect(screen.getByRole("status")).toHaveTextContent("Insufficient evidence");
    fireEvent.click(screen.getByRole("button", { name: "Reset workflow" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});