import type { Metadata } from "next";
import "./globals.css";
import Shell from "@/components/layout/Shell";

export const metadata: Metadata = { title: "AgentSphere", description: "Multi-tenant AI agent, knowledge and workflow automation platform" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className="antialiased"><Shell>{children}</Shell></body></html>
  );
}
