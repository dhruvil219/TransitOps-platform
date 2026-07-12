import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedCounter } from "@/components/fx/AnimatedCounter";
import { getFuelKpis, getFuelChart } from "@/lib/api/fuel";

export const Route = createFileRoute("/fuel")({
  head: () => ({
    meta: [
      { title: "Fuel Analytics — TransitOps" },
      { name: "description", content: "Fuel consumption, cost trends and anomaly detection." },
    ],
  }),
  component: FuelPage,
});

function Tip({ active, payload, label, unit }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string; unit: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-3 py-2 text-xs">
      <p className="font-semibold">{label}</p>
      <p className="text-primary">{payload[0].value.toLocaleString()} {unit}</p>
    </div>
  );
}

function FuelPage() {
  const { data: kpisData, isLoading: kpisLoading } = useQuery({
    queryKey: ["fuel", "kpis"],
    queryFn: getFuelKpis,
  });

  const { data: fuelUsage = [] } = useQuery({
    queryKey: ["fuel", "chart"],
    queryFn: getFuelChart,
  });

  const kpis = [
    { label: "Weekly consumption", value: kpisData?.weeklyLiters ?? 0, suffix: " L" },
    { label: "Weekly fuel spend", value: kpisData?.weeklySpendUsd ?? 0, prefix: "$" },
    { label: "Avg efficiency", value: kpisData?.avgEfficiencyKmL ?? 0, suffix: " km/L", decimals: 1 },
    { label: "Savings vs last month", value: kpisData?.savingsPct ?? 0, suffix: "%" },
  ];

  return (
    <AppShell title="Fuel Analytics" subtitle="Every liter accounted for, every anomaly flagged">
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

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass gradient-border rounded-2xl p-6"
        >
          <h2 className="font-display text-lg font-bold">Fuel Usage</h2>
          <p className="mb-4 text-xs text-muted-foreground">Liters per day</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fuelUsage}>
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={36} />
                <Tooltip content={<Tip unit="L" />} />
                <Line
                  type="monotone"
                  dataKey="liters"
                  stroke="var(--cyan)"
                  strokeWidth={3}
                  dot={{ fill: "var(--cyan)", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, style: { filter: "drop-shadow(0 0 6px var(--cyan))" } }}
                  animationDuration={1400}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass gradient-border rounded-2xl p-6"
        >
          <h2 className="font-display text-lg font-bold">Fuel Cost</h2>
          <p className="mb-4 text-xs text-muted-foreground">USD per day</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fuelUsage}>
                <defs>
                  <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--violet)" />
                    <stop offset="100%" stopColor="var(--electric)" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={36} />
                <Tooltip content={<Tip unit="USD" />} cursor={{ fill: "oklch(0.95 0.01 250 / 5%)" }} />
                <Bar dataKey="cost" fill="url(#costGrad)" radius={[8, 8, 0, 0]} animationDuration={1400} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}
