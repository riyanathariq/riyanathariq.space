"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Activity,
  Briefcase,
  Download,
  FolderOpen,
  Mail,
  Minus,
  Search,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

import {
  FLOW,
  previewExperiences,
  previewProfile,
  previewServices,
} from "@/components/personal-os/content";
import { cn } from "@/lib/utils";

type BootPhase = "off" | "bios" | "kernel" | "desktop";
type WindowId = "about" | "apps" | "jobs" | "contact" | "terminal";

const BOOT_LINES = [
  "riyanathariq.os v0.9 — bootloader",
  "checking mounts… /home /work /ecosystem  ok",
  "loading modules: grpc · gcp · fintech · observability",
  "starting window server…",
  "desktop ready.",
];

const APPS: { id: WindowId; label: string; icon: ReactNode }[] = [
  { id: "about", label: "About Me", icon: <FolderOpen className="size-4" /> },
  { id: "apps", label: "Products & Apps", icon: <Wrench className="size-4" /> },
  { id: "jobs", label: "Work Experience", icon: <Briefcase className="size-4" /> },
  { id: "contact", label: "Contact", icon: <Mail className="size-4" /> },
  { id: "terminal", label: "Terminal", icon: <Terminal className="size-4" /> },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function MaximizeGlyph({ restore }: { restore?: boolean }) {
  // Compact macOS triangles — closer together, still filling the button.
  return (
    <svg viewBox="0 0 12 12" className="size-[11px]" aria-hidden>
      {restore ? (
        <>
          <path d="M5.5 2.2v3.3H2.2z" fill="currentColor" />
          <path d="M6.5 9.8V6.5h3.3z" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M2 2h3.6L2 5.6z" fill="currentColor" />
          <path d="M10 10H6.4L10 6.4z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function TrafficLights({
  maximized,
  onClose,
  onMinimize,
  onMaximize,
}: {
  maximized: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}) {
  const [groupHover, setGroupHover] = useState(false);

  return (
    <div
      className="flex items-center gap-[7px]"
      onMouseEnter={() => setGroupHover(true)}
      onMouseLeave={() => setGroupHover(false)}
    >
      <button
        type="button"
        aria-label="Close"
        title="Close"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="relative flex size-[13px] items-center justify-center rounded-full bg-[#ff5f57] text-[#4a0002] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
      >
        <motion.span
          initial={false}
          animate={{ opacity: groupHover ? 1 : 0 }}
          transition={{ duration: 0.1 }}
          className="flex"
        >
          <X className="size-[9px] stroke-[2.75]" />
        </motion.span>
      </button>
      <button
        type="button"
        aria-label="Minimize"
        title="Minimize"
        onClick={(e) => {
          e.stopPropagation();
          onMinimize();
        }}
        className="relative flex size-[13px] items-center justify-center rounded-full bg-[#febc2e] text-[#5a3a00] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
      >
        <motion.span
          initial={false}
          animate={{ opacity: groupHover ? 1 : 0 }}
          transition={{ duration: 0.1 }}
          className="flex"
        >
          <Minus className="size-[9px] stroke-[2.75]" />
        </motion.span>
      </button>
      <button
        type="button"
        aria-label={maximized ? "Restore" : "Maximize"}
        title={maximized ? "Restore" : "Maximize"}
        onClick={(e) => {
          e.stopPropagation();
          onMaximize();
        }}
        className="relative flex size-[13px] items-center justify-center rounded-full bg-[#28c840] text-[#006500] shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.25)]"
      >
        <motion.span
          initial={false}
          animate={{ opacity: groupHover ? 1 : 0 }}
          transition={{ duration: 0.1 }}
          className="flex"
        >
          <MaximizeGlyph restore={maximized} />
        </motion.span>
      </button>
    </div>
  );
}

function OsWindow({
  id,
  title,
  open,
  maximized,
  z,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  children,
  className,
}: {
  id: WindowId;
  title: string;
  open: boolean;
  maximized: boolean;
  z: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  children: ReactNode | ((ctx: { maximized: boolean }) => ReactNode);
  className?: string;
}) {
  const body = typeof children === "function" ? children({ maximized }) : children;

  return (
    <AnimatePresence>
      {open ? (
        <>
          {maximized ? (
            <motion.div
              key={`${id}-scrim`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] bg-black/55 backdrop-blur-sm"
              onClick={onMaximize}
            />
          ) : null}
          <motion.section
            key={id}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onMouseDown={onFocus}
            style={{ zIndex: maximized ? 56 : z }}
            className={cn(
              "flex flex-col overflow-hidden border border-white/12 bg-[#14141c]/95 shadow-2xl shadow-black/50 backdrop-blur-xl",
              maximized
                ? "fixed inset-3 z-[56] rounded-2xl sm:inset-6 sm:bottom-24 md:inset-x-10 md:top-16 md:bottom-28"
                : "relative min-h-[16rem] rounded-xl",
              !maximized && className,
            )}
          >
            <div className="flex shrink-0 items-center gap-2 border-b border-white/8 bg-white/[0.03] px-3 py-2">
              <TrafficLights
                maximized={maximized}
                onClose={onClose}
                onMinimize={onMinimize}
                onMaximize={onMaximize}
              />
              <p className="ml-2 flex-1 truncate font-mono text-[11px] text-zinc-400">{title}</p>
              {maximized ? (
                <span className="hidden font-mono text-[10px] text-zinc-600 sm:inline">
                  maximized · click green to restore
                </span>
              ) : null}
            </div>
            <div
              className={cn(
                "flex-1 overflow-auto p-4 sm:p-5",
                maximized && "p-5 sm:p-8",
              )}
            >
              {body}
            </div>
          </motion.section>
        </>
      ) : null}
    </AnimatePresence>
  );
}

function DockIcon({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 20 });
  const sy = useSpring(my, { stiffness: 300, damping: 20 });
  const scale = useTransform([sx, sy], ([x, y]) => {
    const d = Math.hypot(Number(x), Number(y));
    return 1 + Math.max(0, 1 - d / 48) * 0.35;
  });

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {hovered ? (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-white/10 bg-[#1a1a24] px-2.5 py-1 text-[11px] text-zinc-200 shadow-lg"
          >
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
      <motion.button
        type="button"
        aria-label={label}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          mx.set(0);
          my.set(0);
        }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - (r.left + r.width / 2));
          my.set(e.clientY - (r.top + r.height / 2));
        }}
        style={{ scale }}
        className="relative flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/8 text-zinc-100 shadow-lg backdrop-blur-md"
        whileTap={{ scale: 0.9 }}
      >
        {children}
        <AnimatePresence>
          {active ? (
            <motion.span
              key="dot"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-sky-300"
            />
          ) : null}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

export function PersonalOsView() {
  const clock = useClock();
  const [boot, setBoot] = useState<BootPhase>("off");
  const [bootLine, setBootLine] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [openWindows, setOpenWindows] = useState<WindowId[]>(["about", "apps"]);
  const [zOrder, setZOrder] = useState<WindowId[]>(["about", "apps"]);
  const [maximized, setMaximized] = useState<WindowId | null>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("os-booted") === "1";
    if (seen) {
      setBoot("desktop");
      return;
    }
    setBoot("bios");
    const t1 = window.setTimeout(() => setBoot("kernel"), 400);
    const t2 = window.setTimeout(() => {
      setBoot("desktop");
      sessionStorage.setItem("os-booted", "1");
    }, 1800);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (boot !== "kernel") return;
    setBootLine(0);
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setBootLine(i);
      if (i >= BOOT_LINES.length) window.clearInterval(id);
    }, 380);
    return () => window.clearInterval(id);
  }, [boot]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const focus = (id: WindowId) => {
    setOpenWindows((w) => (w.includes(id) ? w : [...w, id]));
    setZOrder((z) => [...z.filter((x) => x !== id), id]);
  };

  const closeWin = (id: WindowId) => {
    setOpenWindows((w) => w.filter((x) => x !== id));
    setMaximized((m) => (m === id ? null : m));
  };

  const minimizeWin = (id: WindowId) => {
    setOpenWindows((w) => w.filter((x) => x !== id));
    setMaximized((m) => (m === id ? null : m));
  };

  const toggleMaximize = (id: WindowId) => {
    focus(id);
    setMaximized((m) => (m === id ? null : id));
  };

  /** Dock click: open/restore if closed or minimized; minimize if already open. */
  const toggleDockApp = (id: WindowId) => {
    if (openWindows.includes(id)) {
      minimizeWin(id);
      return;
    }
    focus(id);
  };

  const zIndex = (id: WindowId) => 20 + zOrder.indexOf(id);

  const isOpen = (id: WindowId) => openWindows.includes(id);

  const statusChips = useMemo(
    () => [
      { label: "kernel", value: "backend" },
      { label: "host", value: previewProfile.location },
      { label: "role", value: previewProfile.role },
      { label: "uptime", value: previewProfile.yearsOfExperience },
    ],
    [],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07070a] text-zinc-100">
      {/* Wallpaper */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(56,189,248,0.14),transparent_45%),radial-gradient(ellipse_at_80%_0%,rgba(99,102,241,0.12),transparent_40%),radial-gradient(ellipse_at_50%_100%,rgba(16,185,129,0.08),transparent_50%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      <AnimatePresence>
        {boot !== "desktop" ? (
          <motion.div
            key="boot"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="w-full max-w-lg px-6 font-mono text-sm text-emerald-400/90">
              {boot === "bios" ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 0.7, times: [0, 0.2, 0.8, 1] }}
                >
                  ● power on
                </motion.p>
              ) : null}
              {boot === "kernel" ? (
                <div className="space-y-1.5">
                  {BOOT_LINES.slice(0, bootLine).map((line) => (
                    <motion.p
                      key={line}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-zinc-300"
                    >
                      <span className="text-emerald-500">›</span> {line}
                    </motion.p>
                  ))}
                  <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400/80" />
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {boot === "desktop" ? (
        <>
          {/* Menu bar — expandable */}
          <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.1 }}
            className="sticky top-0 z-50 border-b border-white/10 bg-[#0c0c12]/80 backdrop-blur-xl"
          >
            <div className="mx-auto flex max-w-6xl items-center gap-3 px-3 py-2 sm:px-4">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/5"
                aria-expanded={menuOpen}
              >
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </span>
                <span className="font-mono text-[11px] text-sky-300">riyanathariq.os</span>
                <motion.span
                  animate={{ rotate: menuOpen ? 180 : 0 }}
                  className="text-[10px] text-zinc-500"
                >
                  ▾
                </motion.span>
              </button>

              <div className="hidden items-center gap-3 font-mono text-[11px] text-zinc-500 sm:flex">
                <span className="flex items-center gap-1 text-emerald-400/90">
                  <Activity className="size-3" /> live
                </span>
                <span>{previewProfile.company}</span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCmdOpen(true)}
                  className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:text-white"
                >
                  <Search className="size-3" />
                  ⌘K
                </button>
                <span className="font-mono text-[11px] tabular-nums text-zinc-400">{clock}</span>
              </div>
            </div>

            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-white/8"
                >
                  <div className="mx-auto grid max-w-6xl gap-4 px-4 py-4 sm:grid-cols-3">
                    <div>
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        Control Center
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {statusChips.map((c) => (
                          <motion.div
                            key={c.label}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                          >
                            <p className="font-mono text-[9px] text-zinc-500 uppercase">{c.label}</p>
                            <p className="text-xs text-zinc-200">{c.value}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        Quick launch
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {APPS.map((a) => (
                          <button
                            key={a.id}
                            type="button"
                            onClick={() => {
                              focus(a.id);
                              setMenuOpen(false);
                            }}
                            className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-zinc-300 hover:border-sky-400/40 hover:text-white"
                          >
                            {a.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                        System
                      </p>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        Expand this bar for status, launch apps, or jump to CV / contact. Windows
                        animate open from the dock — close with the red traffic light.
                      </p>
                      <a
                        href={previewProfile.cvUrl}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs text-sky-300 hover:text-sky-200"
                      >
                        <Download className="size-3" /> Download CV
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.header>

          {/* Desktop windows */}
          <main className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-6xl gap-4 px-3 py-6 pb-28 sm:px-4 lg:grid-cols-2">
            <OsWindow
              id="about"
              title="About — whoami"
              open={isOpen("about")}
              maximized={maximized === "about"}
              z={zIndex("about")}
              onFocus={() => focus("about")}
              onClose={() => closeWin("about")}
              onMinimize={() => minimizeWin("about")}
              onMaximize={() => toggleMaximize("about")}
              className="lg:col-span-1"
            >
              {({ maximized: isMax }) => (
                <>
                  <motion.h1
                    layout
                    className={cn(
                      "font-semibold tracking-tight",
                      isMax ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl",
                    )}
                  >
                    {previewProfile.name}
                  </motion.h1>
                  <p className="mt-2 text-sky-200/90">
                    {previewProfile.role} @ {previewProfile.company}
                  </p>
                  <p
                    className={cn(
                      "mt-4 leading-relaxed text-zinc-400",
                      isMax ? "max-w-3xl text-base sm:text-lg" : "text-sm",
                    )}
                  >
                    {isMax ? previewProfile.summary : previewProfile.tagline}
                  </p>
                  <div className="mt-6">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Process graph
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {FLOW.map((step, i) => (
                        <motion.span
                          key={step}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.05 * i }}
                          className="flex items-center gap-2"
                        >
                          <span className="rounded border border-sky-400/30 bg-sky-500/10 px-2 py-1 font-mono text-[11px] text-sky-100">
                            {step}
                          </span>
                          {i < FLOW.length - 1 ? <span className="text-zinc-600">›</span> : null}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                  {isMax ? (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 grid gap-3 sm:grid-cols-3"
                    >
                      {[
                        { k: "Focus", v: previewProfile.focus },
                        { k: "Experience", v: previewProfile.yearsOfExperience },
                        { k: "Location", v: previewProfile.location },
                      ].map((item) => (
                        <div
                          key={item.k}
                          className="rounded-xl border border-white/10 bg-black/30 p-4"
                        >
                          <p className="font-mono text-[10px] text-zinc-500 uppercase">{item.k}</p>
                          <p className="mt-1 text-sm text-zinc-200">{item.v}</p>
                        </div>
                      ))}
                    </motion.div>
                  ) : null}
                </>
              )}
            </OsWindow>

            <OsWindow
              id="apps"
              title="/apps — running services"
              open={isOpen("apps")}
              maximized={maximized === "apps"}
              z={zIndex("apps")}
              onFocus={() => focus("apps")}
              onClose={() => closeWin("apps")}
              onMinimize={() => minimizeWin("apps")}
              onMaximize={() => toggleMaximize("apps")}
            >
              {({ maximized: isMax }) => (
                <ul className={cn("space-y-3", isMax && "space-y-4")}>
                  {previewServices.map((s, i) => (
                    <motion.li
                      key={s.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i }}
                      className={cn(
                        "rounded-lg border border-white/10 bg-black/25 p-3",
                        isMax && "p-5",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h2 className={cn("font-medium", isMax && "text-lg")}>{s.name}</h2>
                        <span className="font-mono text-[10px] text-emerald-400">RUNNING</span>
                      </div>
                      <p className={cn("mt-1.5 text-zinc-400", isMax ? "text-base" : "text-sm")}>
                        {s.description}
                      </p>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-mono text-xs text-sky-300 hover:text-sky-200"
                      >
                        open {s.subdomain} →
                      </a>
                    </motion.li>
                  ))}
                </ul>
              )}
            </OsWindow>

            <OsWindow
              id="jobs"
              title="jobs — experience"
              open={isOpen("jobs")}
              maximized={maximized === "jobs"}
              z={zIndex("jobs")}
              onFocus={() => focus("jobs")}
              onClose={() => closeWin("jobs")}
              onMinimize={() => minimizeWin("jobs")}
              onMaximize={() => toggleMaximize("jobs")}
            >
              {({ maximized: isMax }) => (
                <ul className="space-y-4">
                  {previewExperiences.map((j, i) => (
                    <motion.li
                      key={j.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 * i }}
                      className={isMax ? "rounded-xl border border-white/10 bg-black/25 p-5" : undefined}
                    >
                      <p className={cn("font-medium text-zinc-100", isMax && "text-lg")}>
                        {j.company}
                      </p>
                      <p className="text-sm text-zinc-400">{j.role}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{j.period}</p>
                      {isMax ? (
                        <ul className="mt-3 space-y-2">
                          {j.highlights.slice(0, 4).map((h) => (
                            <li key={h} className="text-sm leading-relaxed text-zinc-400">
                              · {h}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </motion.li>
                  ))}
                </ul>
              )}
            </OsWindow>

            <OsWindow
              id="contact"
              title="contact — inbox"
              open={isOpen("contact")}
              maximized={maximized === "contact"}
              z={zIndex("contact")}
              onFocus={() => focus("contact")}
              onClose={() => closeWin("contact")}
              onMinimize={() => minimizeWin("contact")}
              onMaximize={() => toggleMaximize("contact")}
            >
              {({ maximized: isMax }) => (
                <>
                  <p className={cn("break-all text-sky-200", isMax ? "text-lg" : "text-sm")}>
                    {previewProfile.email}
                  </p>
                  <div className={cn("mt-4 flex flex-col gap-2", isMax ? "text-base" : "text-sm")}>
                    {previewProfile.socials
                      .filter((s) => s.platform !== "email")
                      .map((s) => (
                        <a
                          key={s.platform}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-zinc-400 hover:text-white"
                        >
                          {s.label} →
                        </a>
                      ))}
                  </div>
                  {isMax ? (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-8 max-w-md text-sm leading-relaxed text-zinc-500"
                    >
                      Prefer email for work — LinkedIn for networking, GitHub for code. CV available
                      from the menu bar Control Center.
                    </motion.p>
                  ) : null}
                </>
              )}
            </OsWindow>

            <OsWindow
              id="terminal"
              title="terminal — session"
              open={isOpen("terminal")}
              maximized={maximized === "terminal"}
              z={zIndex("terminal")}
              onFocus={() => focus("terminal")}
              onClose={() => closeWin("terminal")}
              onMinimize={() => minimizeWin("terminal")}
              onMaximize={() => toggleMaximize("terminal")}
              className="lg:col-span-2"
            >
              {({ maximized: isMax }) => (
                <div
                  className={cn(
                    "font-mono leading-relaxed text-emerald-300/90",
                    isMax ? "text-sm sm:text-base" : "text-xs sm:text-sm",
                  )}
                >
                  <p>
                    <span className="text-zinc-500">guest@riyanathariq ~ %</span> whoami
                  </p>
                  <p className="text-zinc-300">{previewProfile.name}</p>
                  <p className="mt-2">
                    <span className="text-zinc-500">guest@riyanathariq ~ %</span> focus
                  </p>
                  <p className="text-zinc-300">{previewProfile.focus}</p>
                  <p className="mt-2">
                    <span className="text-zinc-500">guest@riyanathariq ~ %</span> ls /apps
                  </p>
                  <p className="text-zinc-300">
                    {previewServices.map((s) => s.subdomain).join("  ")}
                  </p>
                  {isMax ? (
                    <>
                      <p className="mt-2">
                        <span className="text-zinc-500">guest@riyanathariq ~ %</span> cat /etc/stack
                      </p>
                      <p className="text-zinc-300">golang · grpc · gcp · microservices · fintech</p>
                      <p className="mt-2">
                        <span className="text-zinc-500">guest@riyanathariq ~ %</span> uptime
                      </p>
                      <p className="text-zinc-300">{previewProfile.yearsOfExperience} engineering</p>
                    </>
                  ) : null}
                  <p className="mt-2 flex items-center gap-1">
                    <span className="text-zinc-500">guest@riyanathariq ~ %</span>
                    <span className="inline-block h-4 w-2 animate-pulse bg-emerald-400" />
                  </p>
                </div>
              )}
            </OsWindow>
          </main>

          {/* Dock */}
          <motion.nav
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 22, delay: 0.25 }}
            className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-end gap-2 rounded-3xl border border-white/12 bg-[#12121a]/75 px-3 py-2.5 shadow-2xl backdrop-blur-xl"
          >
            {APPS.map((a) => (
              <DockIcon
                key={a.id}
                label={a.label}
                active={isOpen(a.id)}
                onClick={() => toggleDockApp(a.id)}
              >
                {a.icon}
              </DockIcon>
            ))}
          </motion.nav>

          {/* Command palette */}
          <AnimatePresence>
            {cmdOpen ? (
              <motion.div
                className="fixed inset-0 z-[70] flex items-start justify-center bg-black/70 pt-[18vh] backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setCmdOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  className="w-full max-w-md rounded-2xl border border-white/15 bg-[#16161e] p-2 shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="px-3 py-2 font-mono text-[11px] text-zinc-500">Command palette</p>
                  {[
                    {
                      label: "Open Tools",
                      action: () => {
                        window.open("https://tools.riyanathariq.space", "_blank");
                      },
                    },
                    {
                      label: "Open Health Score AI",
                      action: () => {
                        window.open("https://web-score.riyanathariq.space", "_blank");
                      },
                    },
                    {
                      label: "Launch Terminal window",
                      action: () => {
                        focus("terminal");
                        setCmdOpen(false);
                      },
                    },
                    {
                      label: "Download CV",
                      action: () => {
                        window.location.href = previewProfile.cvUrl;
                      },
                    },
                  ].map((item, i) => (
                    <motion.button
                      key={item.label}
                      type="button"
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i }}
                      onClick={item.action}
                      className="block w-full rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 hover:bg-sky-500/15"
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </>
      ) : null}
    </div>
  );
}
