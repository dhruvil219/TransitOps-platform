import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedCounter } from "@/components/fx/AnimatedCounter";
import { ProgressRing } from "@/components/fx/ProgressRing";
import {
  getReportKpis,
  getRevenueData,
  getTripsPerDay,
  getFleetHealth,
  exportCsv,
} from "@/lib/api/reports";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — TransitOps" },
      { name: "description", content: "Board-ready KPIs: efficiency, cost, ROI and revenue trends." },
    ],
  }),
  component: Reports,
});

function Tip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-3 py-2 text-xs">
      <p className="font-semibold">{label}</p>
      <p className="text-primary">{payload[0].value.toLocaleString()}</p>
    </div>
  );
}

function Reports() {
  const { data: kpisData, isLoading: kpisLoading } = useQuery({
    queryKey: ["reports", "kpis"],
    queryFn: getReportKpis,
  });

  const { data: revenueSeries = [] } = useQuery({
    queryKey: ["reports", "revenue"],
    queryFn: getRevenueData,
  });

  const { data: tripsPerDay = [] } = useQuery({
    queryKey: ["reports", "trips-per-day"],
    queryFn: getTripsPerDay,
  });

  const { data: fleetHealthData } = useQuery({
    queryKey: ["reports", "fleet-health"],
    queryFn: getFleetHealth,
  });

  const handleExportCsv = async () => {
    try {
      const response = await exportCsv("all");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `transitops_report_${new Date().toISOString().slice(0,10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error("CSV Export failed", err);
    }
  };

  const kpis = [
    { label: "Fleet Efficiency", value: kpisData?.fleetEfficiency ?? 0, suffix: "%" },
    { label: "Fuel Efficiency", value: kpisData?.fuelEfficiencyKmL ?? 0, suffix: " km/L", decimals: 1 },
    { label: "Operational Cost", value: kpisData?.operationalCostK ?? 0, prefix: "$", suffix: "K", decimals: 1 },
    { label: "ROI", value: kpisData?.roi ?? 0, suffix: "%" },
  ];

  return (
    <AppShell title="Reports" subtitle="Operational intelligence, ready for the boardroom">
      <div className="mb-6 flex flex-wrap items-center justify-end gap-3">
        <button className="glass gradient-border flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-transform hover:scale-105 active:scale-95">
          <FileText className="h-4 w-4" /> Export PDF
        </button>
        <button
          onClick={handleExportCsv}
          className="bg-brand flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
        >
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass gradient-border hover-lift rounded-2xl p-5"
          >
            <p className="font-display text-2xl font-bold xl:text-3xl">
              {kpisLoading ? (
                <span className="inline-block h-6 w-16 animate-pulse rounded bg-muted/40" />
              ) : (
                <AnimatedCounter value={k.value} prefix={k.prefix ?? ""} suffix={k.suffix ?? ""} decimals={k.decimals ?? 0} />
              )}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{k.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass gradient-border rounded-2xl p-6 lg:col-span-2"
        >
          <h2 className="font-display text-lg font-bold">Revenue</h2>
          <p className="mb-4 text-xs text-muted-foreground">Monthly revenue, $K</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueSeries}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--violet)" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="var(--violet)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={36} />
                <Tooltip content={<Tip />} />
                <Area type="monotone" dataKey="revenue" stroke="var(--violet)" strokeWidth={2.5} fill="url(#revGrad)" animationDuration={1400} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass gradient-border flex flex-col items-center justify-center rounded-2xl p-6"
        >
          <h2 className="font-display mb-4 self-start text-lg font-bold">Fleet Health</h2>
          <ProgressRing value={fleetHealthData?.health ?? 100} size={170} stroke={12} label="Overall" />
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Composite of vehicle health, on-time rate and incident-free days.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass gradient-border mt-6 rounded-2xl p-6"
      >
        <h2 className="font-display text-lg font-bold">Trips per Day</h2>
        <p className="mb-4 text-xs text-muted-foreground">Completed trips, last 7 days</p>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tripsPerDay}>
              <defs>
                <linearGradient id="tripsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--cyan)" />
                  <stop offset="100%" stopColor="var(--electric)" />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={30} />
              <Tooltip content={<Tip />} cursor={{ fill: "oklch(0.95 0.01 250 / 5%)" }} />
              <Bar dataKey="trips" fill="url(#tripsGrad)" radius={[8, 8, 0, 0]} animationDuration={1400} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </AppShell>
  );
}
