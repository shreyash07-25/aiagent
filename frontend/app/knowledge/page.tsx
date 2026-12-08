"use client";
import { useRef, useState } from "react";
import { FileText, Pencil, Plus, Trash2, Upload } from "lucide-react";
import { Badge, Button, Card, Empty, Field, Modal, PageHeader, Spinner, inputCls } from "@/components/ui";
import { today, uid, useStore } from "@/lib/storage";
import { seedDocs, seedPrompts } from "@/lib/data";
import { Prompt } from "@/types";

export default function KnowledgePage() {
  const [tab, setTab] = useState<"docs" | "prompts">("docs");
  const [docs, setDocs, d] = useStore("as_docs", seedDocs);
  const [prompts, setPrompts, p] = useStore("as_prompts", seedPrompts);
  const fileRef = useRef<HTMLInputElement>(null);
  const [editing, setEditing] = useState<Prompt | "new" | null>(null);
  const [form, setForm] = useState({ name: "", content: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addDoc = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) setDocs([{ id: uid(), name: f.name, type: (f.name.split(".").pop() || "FILE").toUpperCase(), uploadedAt: today() }, ...docs]);
    e.target.value = "";
  };
  const openPrompt = (x: Prompt | "new") => {
    setForm(x === "new" ? { name: "", content: "" } : { name: x.name, content: x.content });
    setErrors({}); setEditing(x);
  };
  const savePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Prompt name is required.";
    if (form.content.trim().length < 10) er.content = "Content must be at least 10 characters.";
    setErrors(er);
    if (Object.keys(er).length) return;
    if (editing === "new") setPrompts([{ id: uid(), version: 1, updatedAt: today(), ...form }, ...prompts]);
    else if (editing) setPrompts(prompts.map((x) => (x.id === editing.id ? { ...x, ...form, version: x.version + 1, updatedAt: today() } : x)));
    setEditing(null);
  };

  const tabCls = (t: string) => `rounded-lg px-4 py-2 text-sm font-medium ${tab === t ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"}`;
  return (
    <>
      <PageHeader title="Knowledge & Prompts" sub="Manage documents and reusable prompts." />
      <div className="mb-4 flex gap-2"><button className={tabCls("docs")} onClick={() => setTab("docs")}>Knowledge base</button><button className={tabCls("prompts")} onClick={() => setTab("prompts")}>Prompts</button></div>
      {!d || !p ? <Spinner /> : tab === "docs" ? (
        <Card>
          <div className="flex items-center justify-between border-b border-slate-100 p-4">
            <p className="text-sm text-slate-500">{docs.length} documents (files are not processed in this demo)</p>
            <Button onClick={() => fileRef.current?.click()}><Upload className="h-4 w-4" />Add document</Button>
            <input ref={fileRef} type="file" className="hidden" onChange={addDoc} />
          </div>
          {docs.length === 0 ? <Empty text="No documents yet. Add one to build your knowledge base." /> : (
            <ul className="divide-y divide-slate-100">
              {docs.map((x) => (
                <li key={x.id} className="flex items-center gap-3 p-4 text-sm">
                  <FileText className="h-5 w-5 text-indigo-500" />
                  <span className="min-w-0 flex-1 truncate font-medium">{x.name}</span>
                  <Badge tone="blue">{x.type}</Badge>
                  <span className="hidden text-slate-500 sm:inline">{x.uploadedAt}</span>
                  <Button variant="danger" aria-label="Delete document" onClick={() => setDocs(docs.filter((y) => y.id !== x.id))}><Trash2 className="h-4 w-4" /></Button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      ) : (
        <>
          <div className="mb-4 flex justify-end"><Button onClick={() => openPrompt("new")}><Plus className="h-4 w-4" />New prompt</Button></div>
          {prompts.length === 0 ? <Card><Empty text="No prompts yet. Create a reusable prompt." /></Card> : (
            <div className="grid gap-4 md:grid-cols-2">
              {prompts.map((x) => (
                <Card key={x.id} className="space-y-2 p-5">
                  <div className="flex items-center justify-between"><h3 className="font-semibold">{x.name}</h3><Badge tone="gray">v{x.version}</Badge></div>
                  <p className="text-sm text-slate-600">{x.content}</p>
                  <div className="flex items-center justify-between pt-1"><span className="text-xs text-slate-400">Updated {x.updatedAt}</span>
                    <div className="flex gap-1">
                      <Button variant="ghost" aria-label="Edit prompt" onClick={() => openPrompt(x)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="danger" aria-label="Delete prompt" onClick={() => confirm(`Delete "${x.name}"?`) && setPrompts(prompts.filter((y) => y.id !== x.id))}><Trash2 className="h-4 w-4" /></Button>
                    </div></div>
                </Card>
              ))}
            </div>
          )}
        </>
      )}
      {editing && (
        <Modal title={editing === "new" ? "New prompt" : "Edit prompt"} onClose={() => setEditing(null)}>
          <form onSubmit={savePrompt} className="space-y-4">
            <Field label="Prompt name" error={errors.name}><input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
            <Field label="Content" error={errors.content}><textarea rows={5} className={inputCls} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></Field>
            <div className="flex justify-end gap-2"><Button type="button" variant="ghost" onClick={() => setEditing(null)}>Cancel</Button><Button type="submit">Save prompt</Button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
