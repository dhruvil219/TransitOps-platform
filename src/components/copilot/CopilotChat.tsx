import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, X, Bot } from "lucide-react";
import { sendCopilotMessage } from "@/lib/api/copilot";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "ai";
  text: string;
}

export function CopilotChat({ tall = false }: { tall?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hi, I'm your Fleet Copilot. Ask me anything about vehicles, drivers, trips or maintenance — or try a suggestion below.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const suggestions = [
    "Which vehicle requires maintenance?",
    "Which driver has the highest safety score?",
    "Show today's summary.",
    "Recommend a vehicle for the next trip.",
  ];

  const ask = async (q: string) => {
    if (!q.trim() || typing) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    try {
      const { reply } = await sendCopilotMessage(q);
      setMessages((m) => [...m, { role: "ai", text: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "ai",
          text: "I'm having trouble connecting to the fleet systems. Please try again.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className={cn("flex flex-col", tall ? "h-[calc(100vh-14rem)] min-h-[28rem]" : "h-[26rem]")}>
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex gap-2.5", m.role === "user" && "justify-end")}
          >
            {m.role === "ai" && (
              <div className="bg-aurora flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
            )}
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                m.role === "ai" ? "glass rounded-tl-sm" : "bg-brand text-primary-foreground rounded-tr-sm font-medium",
              )}
            >
              {m.text}
            </div>
          </motion.div>
        ))}
        {typing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
            <div className="bg-aurora flex h-7 w-7 shrink-0 items-center justify-center rounded-lg">
              <Bot className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="glass flex items-center gap-1.5 rounded-2xl rounded-tl-sm px-4 py-3">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                  animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
                  transition={{ duration: 0.9, delay: d * 0.15, repeat: Infinity }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="space-y-3 border-t border-border p-4">
        <div className="flex flex-wrap gap-2">
          {suggestions.map((q) => (
            <button
              key={q}
              onClick={() => ask(q)}
              className="gradient-border rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {q}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="glass flex items-center gap-2 rounded-xl p-1.5 pl-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your fleet anything…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            className="bg-brand flex h-8 w-8 items-center justify-center rounded-lg text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function CopilotFab() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="bg-aurora glow-violet fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl text-primary-foreground"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ y: { duration: 3, repeat: Infinity, ease: "easeInOut" } }}
        aria-label="Open AI Copilot"
      >
        <Sparkles className="h-6 w-6" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", damping: 26, stiffness: 300 }}
            className="glass-strong fixed right-6 bottom-24 z-50 w-[min(26rem,calc(100vw-3rem))] overflow-hidden rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="bg-aurora flex h-8 w-8 items-center justify-center rounded-lg">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold">AI Fleet Copilot</p>
                  <p className="text-[11px] text-success">● Online</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <CopilotChat />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
