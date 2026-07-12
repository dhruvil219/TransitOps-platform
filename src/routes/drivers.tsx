import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, Route as RouteIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { StatusPill } from "@/components/fx/StatusPill";
import { ProgressRing } from "@/components/fx/ProgressRing";
import { getDrivers } from "@/lib/api/drivers";

export const Route = createFileRoute("/drivers")({
  head: () => ({
    meta: [
      { title: "Drivers — TransitOps" },
      { name: "description", content: "Driver roster with safety scores, hours and license compliance." },
    ],
  }),
  component: Drivers,
});

function mapDriverStatus(status: string): "available" | "on-trip" | "resting" | "suspended" {
  if (status === "ON_TRIP") return "on-trip";
  if (status === "RESTING") return "resting";
  if (status === "SUSPENDED") return "suspended";
  return "available";
}

function Drivers() {
  const { data, isLoading } = useQuery({
    queryKey: ["drivers"],
    queryFn: () => getDrivers({ limit: 50 }),
  });

  const drivers = data?.drivers ?? [];
  const avgSafety = drivers.length
    ? Math.round(drivers.reduce((acc, d) => acc + d.safetyScore, 0) / drivers.length)
    : 0;

  return (
    <AppShell title="Drivers" subtitle={`${drivers.length} drivers · avg safety score ${avgSafety} · all licenses valid`}>
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-2xl p-6 h-48 animate-pulse bg-muted/20" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {drivers.map((d, i) => (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="glass gradient-border hover-lift rounded-2xl p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-aurora font-display flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-bold text-primary-foreground">
                    {d.initials}
                  </div>
                  <div>
                    <h3 className="font-display font-bold">{d.name}</h3>
                    <p className="text-xs text-muted-foreground">{d.id}</p>
                  </div>
                </div>
                <StatusPill status={mapDriverStatus(d.status)} />
              </div>

              <div className="mt-5 flex items-center gap-5">
                <ProgressRing value={d.safetyScore} size={96} stroke={7} label="Safety" />
                <div className="flex-1 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><RouteIcon className="h-3.5 w-3.5" /> Trips</span>
                    <span className="font-semibold tabular-nums">{d.totalTrips}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Hours today</span>
                    <span className="font-semibold tabular-nums">{d.hoursToday}h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5" /> License</span>
                    <span className="font-semibold">{d.licenseExpiry.slice(0, 7)}</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </AppShell>
  );
}
