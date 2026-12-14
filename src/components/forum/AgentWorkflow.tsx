import { useEffect, useState } from "react";
import { Bot, Check, FileCheck2, Fingerprint, GitBranch, Pause, Play, RotateCcw, Search, ShieldCheck, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { workflowScenarios, workflowSteps } from "@/lib/agent-workflows";

const icons = [Fingerprint, GitBranch, Search, ShieldCheck, UserCheck, Bot, FileCheck2];

export default function AgentWorkflow() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const scenario = workflowScenarios[scenarioIndex] ?? workflowScenarios[0];
  const complete = step === workflowSteps.length - 1;
  const awaitingReview = step === 4;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setStep((current) => {
        const next = current + 1;
        if (next === 4 || next === workflowSteps.length - 1) setRunning(false);
        return Math.min(next, workflowSteps.length - 1);
      });
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const reset = () => { setRunning(false); setStep(-1); };
  return <div className="agent-workflow">
    <div className="agent-workflow__top"><span><Bot size={18} aria-hidden="true" /> AGENT ORCHESTRATOR / 01</span><small>Illustrative simulation · no live model calls</small></div>
    <div className="agent-workflow__scenarios" role="group" aria-label="Workflow scenario">
      {workflowScenarios.map((item, index) => <Button key={item.id} variant="ghost" className={index === scenarioIndex ? "is-selected" : ""} aria-pressed={index === scenarioIndex} onClick={() => { setScenarioIndex(index); reset(); }}>{item.label}</Button>)}
    </div>
    <p className="agent-workflow__task">{scenario.task}</p>
    <ol className="agent-workflow__nodes" aria-label="Agent workflow stages">
      {workflowSteps.map((label, index) => {
        const Icon = icons[index] ?? Bot;
        return <li key={label} className={`${index === step ? "is-active" : ""} ${index < step || complete ? "is-done" : ""}`} aria-current={index === step ? "step" : undefined}>
          <span className="agent-workflow__node-icon">{index < step || complete ? <Check aria-hidden="true" /> : <Icon aria-hidden="true" />}</span>
          <span>{label}</span><small>{String(index + 1).padStart(2, "0")}</small>
        </li>;
      })}
    </ol>
    <div className="agent-workflow__bottom">
      <div className="agent-workflow__trace" role="log" aria-live="polite" aria-label="Workflow activity">
        {step < 0 ? <p><span>—</span> Ready for an evaluation brief.</p> : scenario.logs.slice(0, step + 1).map((line, index) => <p key={`${scenario.id}-${index}`}><span>{String(index + 1).padStart(2, "0")}</span>{line}</p>)}
      </div>
      <div className="agent-workflow__controls">
        <span className="agent-workflow__status">{complete ? "Evaluation complete" : awaitingReview && !running ? "Awaiting human review" : running ? "Agents working" : step < 0 ? "Ready" : "Paused"}</span>
        <Button className="forum-button forum-button--accent" disabled={complete} onClick={() => setRunning(!running)}>
          {complete ? <Check aria-hidden="true" /> : running ? <Pause aria-hidden="true" /> : awaitingReview ? <UserCheck aria-hidden="true" /> : <Play aria-hidden="true" />}
          {complete ? "Complete" : running ? "Pause" : awaitingReview ? "Request revision" : step < 0 ? "Run workflow" : "Resume"}
        </Button>
        <Button variant="ghost" size="icon" className="agent-workflow__reset" title="Reset workflow" aria-label="Reset workflow" onClick={reset}><RotateCcw aria-hidden="true" /></Button>
      </div>
    </div>
    {complete ? <div className="agent-workflow__result" role="status"><ShieldCheck aria-hidden="true" /><div><strong>{scenario.outcome}</strong><p>{scenario.detail}</p></div></div> : null}
  </div>;
}