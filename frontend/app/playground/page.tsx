"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, Loader2, Send, User } from "lucide-react";
import { Button, Card, Empty, PageHeader, Spinner, inputCls } from "@/components/ui";
import { today, useStore } from "@/lib/storage";
import { seedAgents, seedExecutions } from "@/lib/data";

type Msg = { role: "user" | "agent"; text: string };

export default function Playground() {
  const [agents, , ready] = useStore("as_agents", seedAgents);
  const [execs, setExecs, eReady] = useStore("as_execs", seedExecutions);
  const [agentId, setAgentId] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const active = agents.filter((a) => a.status === "Active");
  const agent = active.find((a) => a.id === agentId) ?? active[0];

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, loading]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const input = text.trim();
    if (!input || !agent || loading) return;
    setMsgs((m) => [...m, { role: "user", text: input }]);
    setText(""); setLoading(true);
    setTimeout(() => {
      const reply = `[${agent.name}] Thanks for your message: "${input}". This is a mock response; a real AI provider will be connected later.`;
      setMsgs((m) => [...m, { role: "agent", text: reply }]);
      setExecs([{ id: `EXE-${1000 + execs.length + 1}`, agentName: agent.name, input, status: "Success", tokens: Math.round((input.length + reply.length) / 4), date: today() }, ...execs]);
      setLoading(false);
    }, 1200);
  };

  if (!ready || !eReady) return <Spinner />;
  return (
    <>
      <PageHeader title="Agent Playground" sub="Chat with an agent using mock responses." />
      {active.length === 0 ? <Card><Empty text="No active agents. Activate or create an agent first." /></Card> : (
        <Card className="flex h-[70vh] flex-col">
          <div className="border-b border-slate-100 p-4">
            <select aria-label="Select agent" className={`${inputCls} sm:max-w-xs`} value={agent?.id} onChange={(e) => { setAgentId(e.target.value); setMsgs([]); }}>
              {active.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {msgs.length === 0 && <Empty text="Send a message to start the conversation." />}
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.role === "user" ? "justify-end" : ""}`}>
                {m.role === "agent" && <Bot className="mt-1 h-5 w-5 shrink-0 text-indigo-600" />}
                <p className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${m.role === "user" ? "bg-indigo-600 text-white" : "bg-slate-100"}`}>{m.text}</p>
                {m.role === "user" && <User className="mt-1 h-5 w-5 shrink-0 text-slate-400" />}
              </div>
            ))}
            {loading && <div className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="h-4 w-4 animate-spin" />Generating response...</div>}
            <div ref={end} />
          </div>
          <form onSubmit={send} className="flex gap-2 border-t border-slate-100 p-4">
            <input className={inputCls} placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
            <Button type="submit" disabled={!text.trim() || loading}><Send className="h-4 w-4" />Send</Button>
          </form>
        </Card>
      )}
    </>
  );
}
