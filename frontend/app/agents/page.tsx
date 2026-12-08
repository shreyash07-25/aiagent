"use client";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Badge, Button, Card, Empty, Field, Modal, PageHeader, Spinner, inputCls } from "@/components/ui";
import { today, uid, useStore } from "@/lib/storage";
import { seedAgents } from "@/lib/data";
import { Agent } from "@/types";

const blank = { name: "", description: "", systemPrompt: "", status: "Active" as Agent["status"] };

export default function AgentsPage() {
  const [agents, setAgents, ready] = useStore("as_agents", seedAgents);
  const [editing, setEditing] = useState<Agent | "new" | null>(null);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openForm = (a: Agent | "new") => {
    setForm(a === "new" ? blank : { name: a.name, description: a.description, systemPrompt: a.systemPrompt, status: a.status });
    setErrors({}); setEditing(a);
  };
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (form.name.trim().length < 3) er.name = "Name must be at least 3 characters.";
    if (!form.systemPrompt.trim()) er.systemPrompt = "System prompt is required.";
    setErrors(er);
    if (Object.keys(er).length) return;
    if (editing === "new") setAgents([{ id: uid(), createdAt: today(), ...form }, ...agents]);
    else if (editing) setAgents(agents.map((a) => (a.id === editing.id ? { ...a, ...form } : a)));
    setEditing(null);
  };
  const remove = (a: Agent) => { if (confirm(`Delete "${a.name}"?`)) setAgents(agents.filter((x) => x.id !== a.id)); };

  if (!ready) return <Spinner />;
  return (
    <>
      <PageHeader title="Agents" sub="Create and manage your AI agents." action={<Button onClick={() => openForm("new")}><Plus className="h-4 w-4" />New agent</Button>} />
      {agents.length === 0 ? <Card><Empty text="No agents yet. Create your first agent to get started." /></Card> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {agents.map((a) => (
            <Card key={a.id} className="flex flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{a.name}</h3><Badge tone={a.status === "Active" ? "green" : "gray"}>{a.status}</Badge></div>
              <p className="text-sm text-slate-600">{a.description || "No description."}</p>
              <p className="line-clamp-2 rounded-lg bg-slate-50 p-2 text-xs text-slate-500">{a.systemPrompt}</p>
              <div className="mt-auto flex items-center justify-between pt-1">
                <span className="text-xs text-slate-400">Created {a.createdAt}</span>
                <div className="flex gap-1">
                  <Button variant="ghost" onClick={() => openForm(a)} aria-label="Edit agent"><Pencil className="h-4 w-4" /></Button>
                  <Button variant="danger" onClick={() => remove(a)} aria-label="Delete agent"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing === "new" ? "New agent" : "Edit agent"} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-4">
            <Field label="Agent name" error={errors.name}><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Description"><input className={inputCls} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
            <Field label="System prompt" error={errors.systemPrompt}><textarea rows={4} className={inputCls} value={form.systemPrompt} onChange={(e) => setForm({ ...form, systemPrompt: e.target.value })} /></Field>
            <Field label="Status">
              <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Agent["status"] })}><option>Active</option><option>Inactive</option></select>
            </Field>
            <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save agent</Button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
