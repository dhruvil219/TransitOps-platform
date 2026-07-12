import { useMemo } from "react";
import { motion } from "framer-motion";

export function Particles({ count = 24 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: (i * 37 + 11) % 100,
        y: (i * 53 + 7) % 100,
        size: 2 + ((i * 7) % 3),
        duration: 6 + ((i * 3) % 8),
        delay: (i * 0.7) % 5,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-primary/60"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-14, 14, -14], opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export function GlowBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="animate-blob absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-electric/20 blur-[120px]" />
      <div className="animate-blob absolute top-1/3 -right-40 h-[26rem] w-[26rem] rounded-full bg-violet/20 blur-[120px]" style={{ animationDelay: "-6s" }} />
      <div className="animate-blob absolute -bottom-40 left-1/4 h-[24rem] w-[24rem] rounded-full bg-cyan/15 blur-[110px]" style={{ animationDelay: "-12s" }} />
    </div>
  );
}
