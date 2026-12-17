import React from 'react';

export default function StoreSharesChart({ storeShares }) {
  return (
    <div className="h-full rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-[0_10px_30px_rgba(2,6,23,.18)] sm:p-5">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-slate-50">Share of stock vs share of sales</h2>
        <p className="text-xs text-slate-400">Store-level totals (unaffected by product group filter)</p>
      </div>

      <div className="mb-4 flex items-center gap-4 text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
          <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" />
          Stock share
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
          <span className="h-2.5 w-2.5 rounded-sm bg-cyan-400" />
          Sales share
        </span>
      </div>

      <div className="space-y-5">
        {storeShares.map((item) => {
          const stockPct = Math.round(item.stockShare * 100);
          const salesPct = Math.round(item.salesShare * 100);
          return (
            <div key={item.store} className="space-y-1.5">
              <div className="text-sm font-semibold text-slate-200">{item.store}</div>
              {/* Stock bar */}
              <div className="flex items-center gap-2">
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-500 to-slate-300 transition-all"
                    style={{ width: `${Math.min(stockPct * 2, 100)}%` }}
                  />
                </div>
                <span className="w-10 text-right text-xs font-semibold text-slate-300">
                  {stockPct}%
                </span>
              </div>
              {/* Sales bar */}
              <div className="flex items-center gap-2">
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-700 to-cyan-300 transition-all"
                    style={{ width: `${Math.min(salesPct * 2, 100)}%` }}
                  />
                </div>
                <span className="w-10 text-right text-xs font-semibold text-cyan-300">
                  {salesPct}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
