import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { cn } from "@/lib/utils";
import { getUserSettings, updateUserSettings } from "@/lib/api/settings";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — TransitOps" },
      { name: "description", content: "Configure alerts, automation and platform preferences." },
    ],
  }),
  component: SettingsPage,
});

interface ToggleProps {
  isOn: boolean;
  onChange: (val: boolean) => void;
  disabled?: boolean;
}

function Toggle({ isOn, onChange, disabled }: ToggleProps) {
  return (
    <button
      onClick={() => !disabled && onChange(!isOn)}
      disabled={disabled}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors outline-none",
        isOn ? "bg-brand" : "bg-muted",
        disabled && "opacity-50 cursor-not-allowed"
      )}
      role="switch"
      aria-checked={isOn}
    >
      <motion.span
        layout
        transition={{ type: "spring", damping: 26, stiffness: 400 }}
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-foreground shadow",
          isOn ? "left-[22px]" : "left-0.5"
        )}
      />
    </button>
  );
}

function SettingsPage() {
  const queryClient = useQueryClient();

  const { data: settings = {}, isLoading } = useQuery({
    queryKey: ["settings"],
    queryFn: getUserSettings,
  });

  const { mutate: updateSettings, isPending } = useMutation({
    mutationFn: updateUserSettings,
    onSuccess: (newSettings) => {
      queryClient.setQueryData(["settings"], newSettings);
    },
  });

  const handleToggle = (key: string, currentVal: boolean) => {
    const updated = {
      ...settings,
      [key]: (!currentVal).toString(),
    };
    updateSettings(updated);
  };

  const groups = [
    {
      title: "Alerts",
      items: [
        { key: "maint", label: "Maintenance alerts", desc: "Notify when a service window passes 70%" },
        { key: "license", label: "License expiry warnings", desc: "60-day advance warning for driver credentials" },
        { key: "overload", label: "Overload detection", desc: "Alert when a vehicle exceeds 90% capacity" },
      ],
    },
    {
      title: "Automation",
      items: [
        { key: "dispatch", label: "AI Smart Dispatch", desc: "Let Copilot auto-assign vehicles to new loads" },
        { key: "reroute", label: "Auto rerouting", desc: "Apply AI route optimizations without approval" },
        { key: "reports", label: "Weekly report emails", desc: "Send the ops digest every Monday 07:00" },
      ],
    },
  ];

  return (
    <AppShell title="Settings" subtitle="Tune TransitOps to your operation">
      <div className="mx-auto max-w-2xl space-y-6">
        {groups.map((g, gi) => (
          <motion.section
            key={g.title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.12 }}
            className="glass gradient-border rounded-2xl p-6"
          >
            <h2 className="font-display mb-4 text-lg font-bold">{g.title}</h2>
            <div className="space-y-4">
              {g.items.map((it) => {
                const isOn = settings[it.key] === "true";
                return (
                  <div key={it.key} className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{it.label}</p>
                      <p className="text-xs text-muted-foreground">{it.desc}</p>
                    </div>
                    {isLoading ? (
                      <div className="h-6 w-11 rounded-full bg-muted/40 animate-pulse" />
                    ) : (
                      <Toggle
                        isOn={isOn}
                        onChange={() => handleToggle(it.key, isOn)}
                        disabled={isPending}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>
    </AppShell>
  );
}
