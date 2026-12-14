import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import ReactMarkdown from "react-markdown";
import { MessageCircle, Send, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { askForumHelper, submitForumEnquiry } from "@/lib/forum-helper.functions";

type Msg = { role: "user" | "assistant"; content: string };

const greeting: Msg = {
  role: "assistant",
  content: "Hi! Ask me anything about the forum — cities, schedule, themes or partnering.",
};

export default function ForumHelper() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", question: "" });
  const ask = useServerFn(askForumHelper);
  const submit = useServerFn(submitForumEnquiry);

  const askMutation = useMutation({
    mutationFn: (history: Msg[]) => ask({ data: { messages: history.slice(1) } }),
    onSuccess: (res) => {
      setMessages((m) => [...m, { role: "assistant", content: res.error ?? res.reply }]);
      if (res.offerEnquiry) setShowForm(true);
    },
    onError: () => {
      setMessages((m) => [...m, { role: "assistant", content: "Something went wrong. You can send your question to the team below." }]);
      setShowForm(true);
    },
  });

  const enquiry = useMutation({
    mutationFn: () =>
      submit({
        data: {
          ...form,
          conversation: messages.map((m) => `${m.role}: ${m.content}`).join("\n"),
        },
      }),
    onSuccess: (res) => {
      if (res.ok) setSent(true);
    },
  });

  const onAsk = (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || askMutation.isPending) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setInput("");
    if (!form.question) setForm((f) => ({ ...f, question: text }));
    askMutation.mutate(next);
  };

  return (
    <div className="forum-helper">
      {open ? (
        <section className="forum-helper__panel" aria-label="Forum helper">
          <header className="forum-helper__head">
            <div>
              <strong>Forum helper</strong>
              <small>Answers from the forum’s own details</small>
            </div>
            <Button variant="ghost" size="icon" aria-label="Close helper" onClick={() => setOpen(false)}>
              <X aria-hidden="true" />
            </Button>
          </header>
          <div className="forum-helper__log" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`forum-helper__msg is-${m.role}`}>
                <ReactMarkdown>{m.content}</ReactMarkdown>
              </div>
            ))}
            {askMutation.isPending ? <div className="forum-helper__msg is-assistant">Thinking…</div> : null}
            {showForm ? (
              sent ? (
                <p className="forum-helper__sent">Thanks — your enquiry is with the organising team.</p>
              ) : (
                <form
                  className="forum-helper__form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    enquiry.mutate();
                  }}
                >
                  <strong>Send this to the organisers</strong>
                  <input aria-label="Your name" placeholder="Your name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  <input aria-label="Your email" type="email" placeholder="Your email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  <textarea aria-label="Your question" required rows={3} value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} />
                  {enquiry.data && !enquiry.data.ok ? <small>That didn’t send. Please try again.</small> : null}
                  <Button type="submit" className="forum-button forum-button--accent" disabled={enquiry.isPending}>
                    {enquiry.isPending ? "Sending…" : "Send enquiry"}
                  </Button>
                </form>
              )
            ) : null}
          </div>
          <form className="forum-helper__input" onSubmit={onAsk}>
            <input aria-label="Ask a question" placeholder="Ask about dates, schedule, partnering…" value={input} onChange={(e) => setInput(e.target.value)} />
            <Button type="submit" size="icon" aria-label="Send question" disabled={askMutation.isPending}>
              <Send aria-hidden="true" />
            </Button>
          </form>
          {!showForm ? (
            <button type="button" className="forum-helper__link" onClick={() => setShowForm(true)}>
              Prefer to ask the team directly?
            </button>
          ) : null}
        </section>
      ) : (
        <Button className="forum-helper__toggle" onClick={() => setOpen(true)}>
          <MessageCircle aria-hidden="true" /> Ask the forum
        </Button>
      )}
    </div>
  );
}
