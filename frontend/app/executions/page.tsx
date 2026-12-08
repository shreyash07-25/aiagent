"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { Badge, Card, Empty, PageHeader, Spinner, inputCls } from "@/components/ui";
import { useStore } from "@/lib/storage";
import { seedExecutions } from "@/lib/data";

export default function ExecutionsPage() {
  const [execs, , ready] = useStore("as_execs", seedExecutions);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  if (!ready) return <Spinner />;
  const rows = execs.filter((x) => (status === "All" || x.status === status) &&
    `${x.id} ${x.agentName} ${x.input}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Executions" sub="History of every agent run." />
      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input className={`${inputCls} pl-9`} placeholder="Search by ID, agent or input" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <select aria-label="Filter by status" className={`${inputCls} sm:w-40`} value={status} onChange={(e) => setStatus(e.target.value)}>
            {["All", "Success", "Failed", "Running"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {rows.length === 0 ? <Empty text="No executions match your search." /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500"><tr>{["ID", "Agent", "User input", "Status", "Tokens", "Date"].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((x) => (
                  <tr key={x.id}>
                    <td className="px-4 py-3 font-mono text-xs">{x.id}</td><td className="px-4 py-3">{x.agentName}</td>
                    <td className="max-w-xs truncate px-4 py-3">{x.input}</td>
                    <td className="px-4 py-3"><Badge tone={x.status === "Success" ? "green" : x.status === "Failed" ? "red" : "blue"}>{x.status}</Badge></td>
                    <td className="px-4 py-3">{x.tokens.toLocaleString()}</td><td className="whitespace-nowrap px-4 py-3">{x.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
