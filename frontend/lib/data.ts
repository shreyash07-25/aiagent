import { Agent, Doc, Execution, Prompt } from "@/types";

export const seedAgents: Agent[] = [
  { id: "a1", name: "Support Assistant", description: "Answers customer questions using the help center.", systemPrompt: "You are a friendly support agent. Keep answers short and cite help articles.", status: "Active", createdAt: "2026-10-04" },
  { id: "a2", name: "Sales Research Bot", description: "Summarises prospects before sales calls.", systemPrompt: "You research companies and produce a concise one-page briefing.", status: "Active", createdAt: "2026-10-19" },
  { id: "a3", name: "Contract Reviewer", description: "Flags risky clauses in vendor contracts.", systemPrompt: "You review contracts and highlight unusual or risky clauses.", status: "Inactive", createdAt: "2026-11-02" },
  { id: "a4", name: "HR Onboarding Guide", description: "Helps new hires with policies and first-week tasks.", systemPrompt: "You guide new employees through onboarding step by step.", status: "Active", createdAt: "2026-11-21" },
];
export const seedDocs: Doc[] = [
  { id: "d1", name: "Help-Center-Export.pdf", type: "PDF", uploadedAt: "2026-10-05" },
  { id: "d2", name: "Pricing-FAQ.docx", type: "DOCX", uploadedAt: "2026-10-22" },
  { id: "d3", name: "Employee-Handbook.txt", type: "TXT", uploadedAt: "2026-11-23" },
];
export const seedPrompts: Prompt[] = [
  { id: "p1", name: "Polite support reply", content: "Answer the customer politely. Use the knowledge base. If unsure, offer to escalate.", version: 3, updatedAt: "2026-11-28" },
  { id: "p2", name: "Prospect briefing", content: "Summarise the company, recent news, and three talking points for a sales call.", version: 1, updatedAt: "2026-10-20" },
  { id: "p3", name: "Clause risk check", content: "List each clause that may be risky and explain why in one sentence.", version: 2, updatedAt: "2026-11-10" },
];
const ex = (n: number, agentName: string, input: string, status: Execution["status"], tokens: number, date: string): Execution =>
  ({ id: `EXE-${1000 + n}`, agentName, input, status, tokens, date });
export const seedExecutions: Execution[] = [
  ex(1, "Support Assistant", "How do I reset my password?", "Success", 412, "2026-12-07"),
  ex(2, "Sales Research Bot", "Brief me on Acme Corp", "Success", 1260, "2026-12-07"),
  ex(3, "HR Onboarding Guide", "What is the leave policy?", "Success", 538, "2026-12-06"),
  ex(4, "Support Assistant", "Refund for annual plan", "Failed", 95, "2026-12-06"),
  ex(5, "Contract Reviewer", "Review the vendor NDA", "Success", 2104, "2026-12-05"),
  ex(6, "Support Assistant", "Can I change my billing date?", "Success", 377, "2026-12-05"),
  ex(7, "Sales Research Bot", "Competitors of Globex", "Running", 0, "2026-12-04"),
  ex(8, "HR Onboarding Guide", "Where do I find my laptop?", "Success", 301, "2026-12-03"),
];
