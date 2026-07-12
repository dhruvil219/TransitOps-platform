import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { CopilotChat } from "@/components/copilot/CopilotChat";

export const Route = createFileRoute("/copilot")({
  head: () => ({
    meta: [
      { title: "AI Fleet Copilot — TransitOps" },
      { name: "description", content: "Conversational AI copilot for fleet operations decisions." },
    ],
  }),
  component: CopilotPage,
});

function CopilotPage() {
  return (
    <AppShell title="AI Fleet Copilot" subtitle="Your operations analyst that never sleeps">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-strong gradient-border mx-auto max-w-3xl overflow-hidden rounded-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="bg-aurora glow-violet flex h-10 w-10 items-center justify-center rounded-xl">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="font-display font-bold">Fleet Copilot</p>
            <p className="text-xs text-success">● Connected to live telemetry</p>
          </div>
        </div>
        <CopilotChat tall />
      </motion.div>
    </AppShell>
  );
}
