import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarClock, Wrench } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { ProgressRing } from "@/components/fx/ProgressRing";
import { StatusPill } from "@/components/fx/StatusPill";
import { getVehicles } from "@/lib/api/vehicles";
import { getUpcomingMaintenance } from "@/lib/api/maintenance";

export const Route = createFileRoute("/maintenance")({
  head: () => ({
    meta: [
      { title: "Maintenance — TransitOps" },
      { name: "description", content: "Predictive maintenance with health scores and service countdowns." },
    ],
  }),
  component: Maintenance,
});

function ringColor(h: number) {
  if (h >= 90) return "var(--success)";
  if (h >= 75) return "var(--warning)";
  return "var(--danger)";
}

function mapStatus(status: string): "active" | "idle" | "maintenance" {
  if (status === "ON_TRIP") return "active";
  if (status === "IN_SHOP") return "maintenance";
  return "idle";
}

function Maintenance() {
  const { data: vehiclesData, isLoading: vehiclesLoading } = useQuery({
    queryKey: ["vehicles"],
    queryFn: () => getVehicles({ limit: 50 }),
  });

  const { data: upcoming = [], isLoading: upcomingLoading } = useQuery({
    queryKey: ["maintenance", "upcoming"],
    queryFn: getUpcomingMaintenance,
  });

  const vehicles = vehiclesData?.vehicles ?? [];

  return (
    <AppShell title="Maintenance" subtitle="Predict failures before they happen">
      {vehiclesLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 h-56 animate-pulse bg-muted/20" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((v, i) => (
            <motion.article
              key={v.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="glass gradient-border hover-lift rounded-2xl p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-bold">{v.name}</h3>
                  <p className="text-xs text-muted-foreground">{v.registrationNumber}</p>
                </div>
                <StatusPill status={mapStatus(v.status)} />
              </div>

              <div className="mt-5 flex items-center justify-around">
                <ProgressRing value={v.healthScore} size={110} label="Health" color={ringColor(v.healthScore)} />
                <div className="text-center">
                  <CalendarClock className="mx-auto h-5 w-5 text-primary" />
                  <p className="font-display mt-2 text-2xl font-bold tabular-nums">
                    {Math.max(2, Math.round((100 - v.maintenanceWindowPct) / 2))}
                    <span className="text-sm text-muted-foreground"> days</span>
                  </p>
                  <p className="text-[10px] tracking-wider text-muted-foreground uppercase">Next service</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-muted-foreground">Service window used</span>
                  <span className="font-semibold">{Math.round(v.maintenanceWindowPct)}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: v.maintenanceWindowPct > 70 ? "var(--danger)" : "var(--violet)",
                      boxShadow: `0 0 8px ${v.maintenanceWindowPct > 70 ? "var(--danger)" : "var(--violet)"}`,
                    }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${v.maintenanceWindowPct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="glass gradient-border mt-8 rounded-2xl p-6"
      >
        <h2 className="font-display mb-4 flex items-center gap-2 text-lg font-bold">
          <Wrench className="h-5 w-5 text-primary" /> Upcoming Maintenance
        </h2>
        {upcomingLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 rounded-xl bg-muted/20 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No upcoming maintenance scheduled.</p>
            ) : (
              upcoming.map((u, i) => (
                <motion.div
                  key={u.task}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/40 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold">{u.task}</p>
                    <p className="text-xs text-muted-foreground">{u.vehicle}</p>
                  </div>
                  <span className={`text-xs font-semibold ${u.critical ? "text-danger" : "text-muted-foreground"}`}>
                    {u.due}
                  </span>
                </motion.div>
              ))
            )}
          </div>
        )}
      </motion.section>
    </AppShell>
  );
}
