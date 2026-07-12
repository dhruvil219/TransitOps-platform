import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { StatusPill } from "@/components/fx/StatusPill";
import { getTrips } from "@/lib/api/trips";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/trips")({
  head: () => ({
    meta: [
      { title: "Trips — TransitOps" },
      { name: "description", content: "Trip timelines from creation to delivery, tracked in real time." },
    ],
  }),
  component: Trips,
});

function mapTripStatus(status: string): string {
  if (status === "PENDING" || status === "DISPATCHED") return "scheduled";
  if (status === "IN_TRANSIT") return "in-transit";
  if (status === "COMPLETED") return "completed";
  return "resting";
}

function Trips() {
  const { data, isLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: () => getTrips({ limit: 50 }),
  });

  const trips = data?.trips ?? [];

  return (
    <AppShell title="Trips" subtitle="Milestone timelines for every load in motion">
      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 h-64 animate-pulse bg-muted/20" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {trips.map((t, i) => (
            <motion.article
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              className="glass gradient-border hover-lift rounded-2xl p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold">{t.route}</h3>
                  <p className="text-xs text-muted-foreground text-balance">
                    {t.id} · {t.vehicle?.name || "No Vehicle"} · {t.driver?.name || "No Driver"}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-primary">{t.eta || "TBD"}</span>
                  <StatusPill status={mapTripStatus(t.status)} />
                </div>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="bg-aurora h-full rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${t.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <ol className="mt-6 space-y-0">
                {(t.events || []).map((e, j) => (
                  <motion.li
                    key={e.id || j}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.07, duration: 0.4 }}
                    className="relative flex items-center gap-3 pb-5 last:pb-0"
                  >
                    {j < (t.events || []).length - 1 && (
                      <span
                        className={cn(
                          "absolute top-5 left-[9px] h-full w-px",
                          e.done ? "bg-primary/40" : "bg-border",
                        )}
                      />
                    )}
                    {e.done ? (
                      <CheckCircle2 className="relative z-10 h-[19px] w-[19px] shrink-0 text-primary" style={{ filter: "drop-shadow(0 0 5px var(--cyan))" }} />
                    ) : (
                      <Circle className="relative z-10 h-[19px] w-[19px] shrink-0 text-muted-foreground/40" />
                    )}
                    <span className={cn("flex-1 text-sm", e.done ? "font-medium" : "text-muted-foreground")}>
                      {e.label}
                    </span>
                    <span className="text-xs text-muted-foreground tabular-nums">{e.eventTime}</span>
                  </motion.li>
                ))}
              </ol>
            </motion.article>
          ))}
        </div>
      )}
    </AppShell>
  );
}
