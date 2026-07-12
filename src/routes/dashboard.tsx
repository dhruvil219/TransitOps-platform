import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Truck, Route as RouteIcon, Gauge, Wrench, Fuel, DollarSign } from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedCounter } from "@/components/fx/AnimatedCounter";
import { FleetMonitor } from "@/components/dashboard/FleetMonitor";
import { StatusPill } from "@/components/fx/StatusPill";
import {
  getDashboardKpis,
  getFuelChart,
  getVehicleStatus,
  getActiveTrips,
} from "@/lib/api/dashboard";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Command Center — TransitOps" },
      { name: "description", content: "Live fleet command center: vehicles, trips, utilization and revenue at a glance." },
    ],
  }),
  component: Dashboard,
});

const statusColors: Record<string, string> = {
  AVAILABLE: "var(--success)",
  ON_TRIP: "var(--electric)",
  IN_SHOP: "var(--warning)",
  RETIRED: "var(--muted-foreground)",
  IDLE: "var(--cyan)",
};

function ChartTip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-3 py-2 text-xs">
      <p className="font-semibold">{label}</p>
      <p className="text-primary">{payload[0].value} L</p>
    </div>
  );
}

function Dashboard() {
  const { data: kpisData, isLoading: kpisLoading } = useQuery({
    queryKey: ["dashboard", "kpis"],
    queryFn: getDashboardKpis,
  });

  const { data: fuelUsage = [] } = useQuery({
    queryKey: ["dashboard", "fuel-chart"],
    queryFn: getFuelChart,
  });

  const { data: vehicleStatusSplit = [] } = useQuery({
    queryKey: ["dashboard", "vehicle-status"],
    queryFn: getVehicleStatus,
  });

  const { data: activeTrips = [] } = useQuery({
    queryKey: ["dashboard", "active-trips"],
    queryFn: getActiveTrips,
  });

  const kpis = [
    { icon: Truck, label: "Active Vehicles", value: kpisData?.activeVehicles ?? 0, suffix: "", trend: "+3 vs yesterday", color: "var(--cyan)" },
    { icon: RouteIcon, label: "Trips Today", value: kpisData?.tripsToday ?? 0, suffix: "", trend: "+12% WoW", color: "var(--electric)" },
    { icon: Gauge, label: "Fleet Utilization", value: Math.round(kpisData?.fleetUtilization ?? 0), suffix: "%", trend: "target 85%", color: "var(--violet)" },
    { icon: Wrench, label: "In Maintenance", value: kpisData?.inMaintenance ?? 0, suffix: "", trend: `${kpisData?.criticalAlerts ?? 0} critical`, color: "var(--warning)" },
    { icon: Fuel, label: "Fuel Cost Today", value: Math.round(kpisData?.fuelCostToday ?? 0), suffix: "", prefix: "$", trend: "−6% vs avg", color: "var(--cyan)" },
    { icon: DollarSign, label: "Total Revenue", value: (kpisData?.totalRevenue ?? 0) / 1000, suffix: "K", prefix: "$", decimals: 1, trend: "+18% MoM", color: "var(--success)" },
  ];

  return (
    <AppShell title="Command Center" subtitle="Real-time overview of your entire operation">
      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="glass gradient-border hover-lift rounded-2xl p-5"
          >
            <div className="flex items-center justify-between">
              <k.icon className="h-5 w-5" style={{ color: k.color }} />
              <span className="text-[10px] text-muted-foreground">{k.trend}</span>
            </div>
            <p className="font-display mt-3 text-2xl font-bold xl:text-3xl">
              {kpisLoading ? (
                <span className="inline-block h-6 w-16 animate-pulse rounded bg-muted/40" />
              ) : (
                <AnimatedCounter value={k.value} suffix={k.suffix} prefix={k.prefix ?? ""} decimals={k.decimals ?? 0} />
              )}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{k.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Fleet monitor + status split */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass gradient-border rounded-2xl p-6 lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-bold">Live Fleet Monitor</h2>
              <p className="text-xs text-muted-foreground">Vehicles in motion across active corridors</p>
            </div>
            <StatusPill status="active" />
          </div>
          <FleetMonitor />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="glass gradient-border rounded-2xl p-6"
        >
          <h2 className="font-display text-lg font-bold">Vehicle Status</h2>
          <p className="text-xs text-muted-foreground">Fleet distribution right now</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={vehicleStatusSplit} dataKey="value" innerRadius={55} outerRadius={80} paddingAngle={4} stroke="none">
                  {vehicleStatusSplit.map((s, i) => (
                    <Cell key={i} fill={statusColors[s.key] || "var(--muted-foreground)"} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2">
            {vehicleStatusSplit.map((s, i) => (
              <div key={s.key} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: statusColors[s.key] || "var(--muted-foreground)" }} />
                  {s.name}
                </span>
                <span className="font-semibold">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Fuel chart + active trips */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="glass gradient-border rounded-2xl p-6 lg:col-span-2"
        >
          <h2 className="font-display text-lg font-bold">Fuel Usage — Last 7 Days</h2>
          <p className="mb-4 text-xs text-muted-foreground">Liters consumed across the fleet</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fuelUsage}>
                <defs>
                  <linearGradient id="fuelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--cyan)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--cyan)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={36} />
                <Tooltip content={<ChartTip />} />
                <Area type="monotone" dataKey="liters" stroke="var(--cyan)" strokeWidth={2.5} fill="url(#fuelGrad)" animationDuration={1400} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="glass gradient-border rounded-2xl p-6"
        >
          <h2 className="font-display mb-4 text-lg font-bold">Active Trips</h2>
          <div className="space-y-4">
            {activeTrips.length === 0 ? (
              <p className="text-center py-8 text-sm text-muted-foreground">No active trips currently in transit.</p>
            ) : (
              activeTrips.map((t) => (
                <div key={t.id} className="rounded-xl bg-muted/40 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-semibold">{t.route}</p>
                    <span className="shrink-0 text-[11px] text-primary">{t.eta}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{t.driver} · {t.vehicle}</p>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="bg-brand h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${t.progress}%` }}
                      transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
