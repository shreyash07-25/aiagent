"use client";
import { Activity, Bot, Cpu, Zap } from "lucide-react";
import { Badge, Card, PageHeader, Spinner } from "@/components/ui";
import { useStore } from "@/lib/storage";
import { seedAgents, seedExecutions } from "@/lib/data";

export default function Dashboard() {
  const [agents, , a] = useStore("as_agents", seedAgents);
  const [execs, , e] = useStore("as_execs", seedExecutions);
  if (!a || !e) return <Spinner />;
  const tokens = execs.reduce((s, x) => s + x.tokens, 0);
  const stats = [
    { label: "Total agents", value: agents.length, icon: Bot },
    { label: "Active agents", value: agents.filter((x) => x.status === "Active").length, icon: Activity },
    { label: "Total executions", value: execs.length, icon: Zap },
    { label: "Token usage", value: tokens.toLocaleString(), icon: Cpu },
  ];
  const byAgent = Object.entries(execs.reduce<Record<string, number>>((m, x) => ({ ...m, [x.agentName]: (m[x.agentName] ?? 0) + x.tokens }), {})).sort((p, q) => q[1] - p[1]);
  const max = Math.max(1, ...byAgent.map((b) => b[1]));
  return (
    <>
      <PageHeader title="Dashboard" sub="Overview of your agents and usage." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-center gap-4 p-5">
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600"><Icon className="h-5 w-5" /></div>
            <div><p className="text-sm text-slate-500">{label}</p><p className="text-2xl font-semibold">{value}</p></div>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 font-semibold">Recent activity</h2>
          {execs.length === 0 ? <p className="text-sm text-slate-500">No executions yet. Try the Playground.</p> : (
            <ul className="divide-y divide-slate-100">
              {execs.slice(0, 5).map((x) => (
                <li key={x.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <div className="min-w-0"><p className="truncate font-medium">{x.input}</p><p className="text-xs text-slate-500">{x.agentName} · {x.date}</p></div>
                  <Badge tone={x.status === "Success" ? "green" : x.status === "Failed" ? "red" : "blue"}>{x.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="p-5">
          <h2 className="mb-4 font-semibold">Token usage by agent</h2>
          {byAgent.length === 0 ? <p className="text-sm text-slate-500">No usage yet.</p> : (
            <div className="space-y-3">
              {byAgent.map(([name, t]) => (
                <div key={name}>
                  <div className="mb-1 flex justify-between text-xs text-slate-600"><span>{name}</span><span>{t.toLocaleString()}</span></div>
                  <div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-indigo-500" style={{ width: `${(t / max) * 100}%` }} /></div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
