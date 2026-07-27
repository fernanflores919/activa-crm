import type { CaseKpi } from "@/lib/data/case-studies";

export function KpiGrid({ kpis }: { kpis: CaseKpi[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-xl border border-border bg-surface/60 p-5 text-center"
        >
          <p className="text-2xl font-semibold tracking-tight text-gradient">
            {kpi.value}
          </p>
          <p className="mt-1 text-xs text-muted">{kpi.label}</p>
        </div>
      ))}
    </div>
  );
}
