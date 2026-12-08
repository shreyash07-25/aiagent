export type Agent = { id: string; name: string; description: string; systemPrompt: string; status: "Active" | "Inactive"; createdAt: string };
export type Doc = { id: string; name: string; type: string; uploadedAt: string };
export type Prompt = { id: string; name: string; content: string; version: number; updatedAt: string };
export type Execution = { id: string; agentName: string; input: string; status: "Success" | "Failed" | "Running"; tokens: number; date: string };
