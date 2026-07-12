import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  active: "bg-success/15 text-success border-success/30",
  "on-trip": "bg-success/15 text-success border-success/30",
  completed: "bg-success/15 text-success border-success/30",
  idle: "bg-warning/15 text-warning border-warning/30",
  available: "bg-cyan/15 text-cyan border-cyan/30",
  scheduled: "bg-cyan/15 text-cyan border-cyan/30",
  "in-transit": "bg-electric/20 text-primary border-primary/30",
  maintenance: "bg-danger/15 text-danger border-danger/30",
  resting: "bg-muted text-muted-foreground border-border",
};

export function StatusPill({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider",
        styles[status] ?? styles.idle,
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current status-pulse" />
      {status.replace("-", " ")}
    </span>
  );
}
