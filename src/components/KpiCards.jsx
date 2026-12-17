import React from 'react';
import { formatKpiValue, formatChange } from '../utils/formatters';

export default function KpiCards({ kpis }) {
  return (
    <section aria-label="Key performance indicators" className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {kpis.map((kpi) => {
        const hasChange = typeof kpi.change === 'number';
        const isNegative = hasChange && kpi.change < 0;
        const isPositive = hasChange && kpi.change > 0;
        return (
          <div
            key={kpi.label}
            className="group rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-900/75 p-4 shadow-[0_10px_30px_rgba(2,6,23,.18)] transition duration-200 hover:-translate-y-0.5 hover:border-slate-700 hover:shadow-[0_14px_36px_rgba(2,6,23,.28)]"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {kpi.label}
            </p>
            <div className="mt-2 flex items-baseline gap-2.5 flex-wrap">
              <span className="text-2xl font-bold text-slate-50">
                {formatKpiValue(kpi.value, kpi.format)}
              </span>
              {hasChange && (
                <span
                  className={`text-sm font-semibold ${
                    isNegative
                      ? 'text-red-400'
                      : isPositive
                      ? 'text-emerald-400'
                      : 'text-slate-400'
                  }`}
                >
                  {formatChange(kpi.change, kpi.changeUnit)}
                </span>
              )}
            </div>
            {kpi.note && (
              <p className="mt-1.5 text-xs text-slate-400">{kpi.note}</p>
            )}
          </div>
        );
      })}
    </section>
  );
}
