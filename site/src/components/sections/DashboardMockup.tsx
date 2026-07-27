"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, TrendingUp, Users2 } from "lucide-react";

const bars = [38, 52, 44, 68, 58, 74, 62, 84, 70, 92, 80, 98];

const stats = [
  { icon: TrendingUp, label: "ROAS", value: "4.8x", color: "text-emerald-400" },
  { icon: MessageCircle, label: "Mensajes", value: "312", color: "text-blue-400" },
  { icon: Users2, label: "Alcance", value: "58.2k", color: "text-purple-400" },
];

export function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 6 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-3xl [perspective:1200px]"
    >
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-accent-from/20 via-accent-via/10 to-accent-to/20 blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/60">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-4 py-3">
          <span className="size-2.5 rounded-full bg-red-400/70" />
          <span className="size-2.5 rounded-full bg-yellow-400/70" />
          <span className="size-2.5 rounded-full bg-green-400/70" />
          <span className="ml-4 text-xs text-muted">
            Panel de campañas — Meta Ads
          </span>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.12, duration: 0.5 }}
              className="rounded-xl border border-border bg-surface-2/60 p-4"
            >
              <div className="flex items-center justify-between">
                <stat.icon className={`size-4 ${stat.color}`} />
                <ArrowUpRight className="size-3.5 text-muted" />
              </div>
              <p className="mt-3 text-xl font-semibold tracking-tight text-fg">
                {stat.value}
              </p>
              <p className="text-xs text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-border p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-medium text-muted">
              Rendimiento — últimos 12 días
            </p>
            <span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
              +64%
            </span>
          </div>
          <div className="flex h-28 items-end gap-2">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{
                  delay: 0.9 + i * 0.05,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex-1 rounded-t-sm bg-gradient-to-t from-accent-from/70 to-accent-to/70"
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
