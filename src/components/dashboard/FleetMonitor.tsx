import { motion } from "framer-motion";

const routes = [
  { d: "M 40 200 C 160 60, 340 60, 470 160", color: "var(--cyan)", dur: 9, status: "var(--success)" },
  { d: "M 60 260 C 200 300, 380 260, 540 120", color: "var(--electric)", dur: 12, status: "var(--success)" },
  { d: "M 30 100 C 180 160, 320 200, 560 230", color: "var(--violet)", dur: 10, status: "var(--warning)" },
  { d: "M 100 40 C 220 120, 300 260, 500 280", color: "var(--cyan)", dur: 14, status: "var(--danger)" },
];

const hubs = [
  { x: 40, y: 200 }, { x: 470, y: 160 }, { x: 60, y: 260 }, { x: 540, y: 120 },
  { x: 30, y: 100 }, { x: 560, y: 230 }, { x: 100, y: 40 }, { x: 500, y: 280 },
];

export function FleetMonitor() {
  return (
    <div className="relative h-72 w-full overflow-hidden rounded-xl bg-background/40">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <svg viewBox="0 0 600 320" className="relative h-full w-full" preserveAspectRatio="xMidYMid meet">
        {routes.map((r, i) => (
          <g key={i}>
            <path d={r.d} fill="none" stroke={r.color} strokeOpacity={0.18} strokeWidth={2} />
            <path
              d={r.d}
              fill="none"
              stroke={r.color}
              strokeOpacity={0.55}
              strokeWidth={2}
              strokeDasharray="6 18"
              style={{ animation: "dash-flow 1.2s linear infinite" }}
            />
            {/* vehicle dot travelling the route */}
            <circle r={5} fill={r.status} style={{ filter: `drop-shadow(0 0 6px ${r.status})` }}>
              <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={r.d} />
            </circle>
            <circle r={9} fill="none" stroke={r.status} strokeOpacity={0.5}>
              <animateMotion dur={`${r.dur}s`} repeatCount="indefinite" path={r.d} />
              <animate attributeName="r" values="6;12;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>
        ))}
        {hubs.map((h, i) => (
          <g key={i}>
            <circle cx={h.x} cy={h.y} r={4} fill="var(--foreground)" fillOpacity={0.9} />
            <circle cx={h.x} cy={h.y} r={8} fill="none" stroke="var(--cyan)" strokeOpacity={0.4} />
          </g>
        ))}
      </svg>
      <div className="absolute bottom-3 left-3 flex gap-3">
        {[
          { c: "bg-success", l: "On schedule" },
          { c: "bg-warning", l: "Delayed" },
          { c: "bg-danger", l: "Attention" },
        ].map((s) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] text-muted-foreground"
          >
            <span className={`h-2 w-2 rounded-full ${s.c} status-pulse`} />
            {s.l}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
