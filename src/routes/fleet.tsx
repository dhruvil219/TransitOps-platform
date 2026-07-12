import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Fuel, Gauge, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { StatusPill } from "@/components/fx/StatusPill";
import { getVehicles } from "@/lib/api/vehicles";
import truck1 from "@/assets/truck-1.jpg";
import truck2 from "@/assets/truck-2.jpg";
import van1 from "@/assets/van-1.jpg";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet Overview — TransitOps" },
      { name: "description", content: "Every vehicle with live health, fuel and maintenance status." },
    ],
  }),
  component: Fleet,
});

const imageMap: Record<string, string> = {
  "truck1": truck1,
  "truck2": truck2,
  "van1": van1,
  "truck": truck1,
};

function getVehicleImage(url: string | null) {
  if (!url) return truck1;
  return imageMap[url] || truck1;
}

function healthColor(h: number) {
  if (h >= 90) return "var(--success)";
  if (h >= 75) return "var(--warning)";
  return "var(--danger)";
}

function mapStatus(status: string): "active" | "idle" | "maintenance" {
  if (status === "ON_TRIP") return "active";
  if (status === "IN_SHOP") return "maintenance";
  return "idle";
}

function Fleet() {
  const { data, isLoading } = useQuery({
    queryKey: ["vehicles"],
    queryFn: () => getVehicles({ limit: 50 }),
  });

  const vehicles = data?.vehicles ?? [];

  return (
    <AppShell title="Fleet Overview" subtitle={`${vehicles.length} vehicles · ${vehicles.filter(v => v.status === "ON_TRIP").length} active · ${vehicles.filter(v => v.status === "IDLE").length} idle · ${vehicles.filter(v => v.status === "IN_SHOP").length} in maintenance`}>
      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-2xl p-5 h-80 animate-pulse bg-muted/20" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {vehicles.map((v, i) => {
            const activeTrip = v.trips?.[0];
            const driverName = activeTrip?.driver?.name || "Unassigned";
            const routeName = v.status === "IN_SHOP" ? "Maintenance Bay" : (activeTrip?.route || "Depot — Standby");

            return (
              <motion.article
                key={v.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="glass gradient-border hover-lift group overflow-hidden rounded-2xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={getVehicleImage(v.imageUrl)}
                    alt={v.name}
                    loading="lazy"
                    width={800}
                    height={512}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                  <div className="absolute top-3 right-3">
                    <StatusPill status={mapStatus(v.status)} />
                  </div>
                  <div className="absolute bottom-3 left-4">
                    <h3 className="font-display text-lg font-bold">{v.name}</h3>
                    <p className="text-xs text-muted-foreground">{v.registrationNumber} · {v.capacityTons} t</p>
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {driverName}</span>
                    <span className="truncate max-w-[180px]">{routeName}</span>
                  </div>

                  {[
                    { icon: Gauge, label: "Health Score", value: v.healthScore, color: healthColor(v.healthScore) },
                    { icon: Fuel, label: "Fuel Level", value: v.fuelLevel, color: "var(--cyan)" },
                    { icon: null, label: "Maintenance Window", value: v.maintenanceWindowPct, color: "var(--violet)" },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">{bar.label}</span>
                        <span className="font-semibold tabular-nums">{Math.round(bar.value)}%</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: bar.color, boxShadow: `0 0 8px ${bar.color}` }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </AppShell>
  );
}
