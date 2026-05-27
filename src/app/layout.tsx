import "./globals.css";
export const metadata = { title: "Forge Bench", description: "A client-side dashboard for designing, tracking, and comparing agentic LLM workflow experiments with guardrail configurations." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
