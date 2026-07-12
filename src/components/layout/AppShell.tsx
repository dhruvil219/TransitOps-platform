import { useState, useEffect, type ReactNode } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Truck, Users, Route as RouteIcon, Wrench, Fuel,
  BarChart3, Sparkles, Settings, Search, Bell, ChevronsLeft, ChevronsRight,
  Moon, Sun, X, AlertTriangle, CheckCircle2, Info, ShieldAlert, Zap, LogOut,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@/lib/api/notifications";
import { useAuth } from "@/lib/auth-context";
import { CopilotFab } from "@/components/copilot/CopilotChat";
import { GlowBlobs } from "@/components/fx/Particles";
import { cn } from "@/lib/utils";

function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

const nav = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Fleet", to: "/fleet", icon: Truck },
  { label: "Drivers", to: "/drivers", icon: Users },
  { label: "Trips", to: "/trips", icon: RouteIcon },
  { label: "Maintenance", to: "/maintenance", icon: Wrench },
  { label: "Fuel", to: "/fuel", icon: Fuel },
  { label: "Reports", to: "/reports", icon: BarChart3 },
  { label: "AI Copilot", to: "/copilot", icon: Sparkles },
  { label: "Settings", to: "/settings", icon: Settings },
] as const;

const kindIcon = {
  danger: ShieldAlert,
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
};
const kindColor = {
  danger: "text-danger",
  warning: "text-warning",
  success: "text-success",
  info: "text-primary",
};

function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="hidden text-right lg:block">
      <p className="font-display text-sm font-bold tabular-nums">
        {now ? now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--:--:--"}
      </p>
      <p className="text-[11px] text-muted-foreground">
        {now ? now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }) : ""}
      </p>
    </div>
  );
}

export function AppShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { initials, logout } = useAuth();
  
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
    setIsDark(!isDark);
  };

  const handleLogout = async () => {
    await logout();
    navigate({ to: "/login" });
  };

  const { data: rawNotifications = [] } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
    refetchInterval: 60000,
  });

  const notifications = rawNotifications.map((n) => ({
    id: n.id,
    title: n.title,
    detail: n.detail,
    time: formatRelativeTime(n.createdAt),
    kind: n.kind.toLowerCase() as 'warning' | 'danger' | 'success' | 'info',
  }));


  return (
    <div className="relative flex min-h-screen w-full">
      <GlowBlobs />

      {/* Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 76 : 248 }}
        transition={{ type: "spring", damping: 26, stiffness: 260 }}
        className="glass-strong sticky top-0 z-40 hidden h-screen shrink-0 flex-col border-r border-sidebar-border md:flex"
      >
        <div className="flex items-center gap-2.5 px-5 py-6">
          <div className="bg-aurora glow-cyan flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          {!collapsed && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-display text-lg font-bold tracking-tight">
              Transit<span className="text-gradient">Ops</span>
            </motion.span>
          )}
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="gradient-border absolute inset-0 rounded-xl bg-muted/60"
                    transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  />
                )}
                <item.icon className={cn("relative h-[18px] w-[18px] shrink-0", active && "text-primary")} />
                {!collapsed && <span className="relative truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={() => setCollapsed((c) => !c)}
          className="mx-3 mb-5 flex items-center justify-center gap-2 rounded-xl border border-border py-2 text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
        >
          {collapsed ? <ChevronsRight className="h-4 w-4" /> : (<><ChevronsLeft className="h-4 w-4" /> Collapse</>)}
        </button>
      </motion.aside>

      {/* Main */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="glass-strong sticky top-0 z-30 flex items-center gap-3 border-b border-border px-4 py-3 md:px-8">
          <Link to="/" className="font-display text-base font-bold md:hidden">
            T<span className="text-gradient">O</span>
          </Link>
          <div className="glass hidden min-w-0 flex-1 items-center gap-2 rounded-xl px-3.5 py-2 sm:flex md:max-w-md">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <input
              placeholder="Search vehicles, drivers, trips…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">⌘K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-2 md:gap-4">
            <Clock />
            <button
              className="relative rounded-xl p-2.5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifications"
            >
              <Bell className="h-[18px] w-[18px]" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-danger status-pulse" />
            </button>
            <button
              onClick={toggleTheme}
              className="rounded-xl p-2.5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              aria-label="Toggle theme"
              title={isDark ? "Light mode engaged" : "Dark ops mode engaged"}
            >
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <div className="bg-aurora flex h-9 w-9 items-center justify-center rounded-xl font-display text-xs font-bold text-primary-foreground">
              {initials}
            </div>
            <button
              onClick={handleLogout}
              className="rounded-xl p-2.5 text-muted-foreground transition-colors hover:bg-red-500/10 hover:text-red-500"
              title="Log out"
            >
              <LogOut className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        <main className="relative flex-1 px-4 py-6 md:px-8 md:py-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-7">
              <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
            </div>
            {children}
          </motion.div>
        </main>

        {/* Mobile bottom nav */}
        <nav className="glass-strong sticky bottom-0 z-30 flex justify-around border-t border-border py-2 md:hidden">
          {nav.slice(0, 5).map((item) => {
            const active = pathname === item.to;
            return (
              <Link key={item.to} to={item.to} className={cn("rounded-xl p-2.5", active ? "text-primary" : "text-muted-foreground")}>
                <item.icon className="h-5 w-5" />
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Notifications drawer */}
      <AnimatePresence>
        {notifOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNotifOpen(false)}
              className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="glass-strong fixed top-0 right-0 z-50 h-full w-[min(24rem,100vw)] border-l border-border"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="font-display text-lg font-bold">Notifications</h2>
                <button
                  onClick={() => setNotifOpen(false)}
                  className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3 overflow-y-auto p-4">
                {notifications.map((n, i) => {
                  const Icon = kindIcon[n.kind];
                  return (
                    <motion.div
                      key={n.id}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                      className="glass hover-lift flex gap-3 rounded-xl p-3.5"
                    >
                      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", kindColor[n.kind])} />
                      <div className="min-w-0">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className="truncate text-sm font-semibold">{n.title}</p>
                          <span className="shrink-0 text-[11px] text-muted-foreground">{n.time}</span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.detail}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CopilotFab />
    </div>
  );
}
