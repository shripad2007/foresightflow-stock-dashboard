import React, { useState } from 'react';
import { STORE_COLORS, getCoverStatus } from '../utils/formatters';

export default function WeeksOfCoverChart({
  productGroups,
  stores,
  selectedStore,
}) {
  const [tooltip, setTooltip] = useState(null);

  const maxWeeks = 36;
  const ticks = [0, 6, 12, 18, 24, 30, 36];

  const statusStyles = {
    short: 'bg-red-950/60 text-red-300',
    healthy: 'bg-emerald-950/60 text-emerald-300',
    long: 'bg-amber-950/60 text-amber-300',
  };

  return (
    <div className="relative rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-3 shadow-[0_10px_30px_rgba(2,6,23,.18)] sm:p-5">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Weeks of cover by product group</h2>
          <p className="text-xs text-slate-400">Grey band shows healthy range (short limit to long limit)</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {stores.map((store) => {
            const faded = selectedStore !== 'All' && selectedStore !== store;
            return (
              <span
                key={store}
                className={`inline-flex items-center gap-1.5 font-medium transition-opacity ${
                  faded ? 'opacity-30' : 'opacity-100'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: STORE_COLORS[store] || '#475569' }}
                />
                {store}
              </span>
            );
          })}
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2.5 w-4 rounded-sm bg-slate-700" />
            Healthy range
          </span>
        </div>
      </div>

      {productGroups.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">No product groups match the selected filter.</p>
      ) : (
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[440px]">
            {/* Rows */}
            <div className="space-y-4">
              {productGroups.map((pg) => {
                const bandLeft = `${(pg.shortLimit / maxWeeks) * 100}%`;
                const bandWidth = `${((pg.longLimit - pg.shortLimit) / maxWeeks) * 100}%`;

                return (
                  <div key={pg.name} className="grid grid-cols-[120px_1fr] items-center gap-3">
                    <span className="truncate text-sm font-medium text-slate-300" title={pg.name}>
                      {pg.name}
                    </span>
                    <div className="relative h-7 rounded-md bg-slate-950">
                      {/* Gridlines */}
                      {ticks.map((t) => (
                        <span
                          key={t}
                          className="absolute top-0 bottom-0 w-px bg-slate-700/70"
                          style={{ left: `${(t / maxWeeks) * 100}%` }}
                        />
                      ))}

                      {/* Healthy band */}
                      <div
                        className="absolute top-1 bottom-1 rounded bg-slate-600/70"
                        style={{ left: bandLeft, width: bandWidth }}
                        title={`Healthy range: ${pg.shortLimit}–${pg.longLimit} weeks`}
                      />

                      {/* Store dots */}
                      {stores.map((store) => {
                        const value = pg.weeksOfCover[store];
                        if (typeof value !== 'number') return null;
                        const status = getCoverStatus(value, pg.shortLimit, pg.longLimit);
                        const isHighlighted = selectedStore === 'All' || selectedStore === store;
                        const leftPct = Math.min((value / maxWeeks) * 100, 100);

                        return (
                          <button
                            key={store}
                            type="button"
                            onMouseEnter={() =>
                              setTooltip({
                                group: pg.name,
                                store,
                                value,
                                shortLimit: pg.shortLimit,
                                longLimit: pg.longLimit,
                                status,
                              })
                            }
                            onMouseLeave={() => setTooltip(null)}
                            onFocus={() =>
                              setTooltip({
                                group: pg.name,
                                store,
                                value,
                                shortLimit: pg.shortLimit,
                                longLimit: pg.longLimit,
                                status,
                              })
                            }
                            onBlur={() => setTooltip(null)}
                            onClick={() =>
                              setTooltip((prev) =>
                                prev && prev.group === pg.name && prev.store === store
                                  ? null
                                  : {
                                      group: pg.name,
                                      store,
                                      value,
                                      shortLimit: pg.shortLimit,
                                      longLimit: pg.longLimit,
                                      status,
                                    }
                              )
                            }
                            aria-label={`${pg.name}, ${store}: ${value} weeks of cover (${status})`}
                            className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900 shadow transition-all ${
                              isHighlighted ? 'z-20 scale-100 opacity-100 hover:scale-125' : 'z-10 scale-90 opacity-20'
                            }`}
                            style={{
                              left: `${leftPct}%`,
                              backgroundColor: STORE_COLORS[store] || '#475569',
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Shared X-axis */}
            <div className="mt-3 grid grid-cols-[120px_1fr] gap-3">
              <div />
              <div className="relative h-5 border-t border-slate-800">
                {ticks.map((t) => (
                  <span
                    key={t}
                    className="absolute top-1 -translate-x-1/2 text-[11px] text-slate-400"
                    style={{ left: `${(t / maxWeeks) * 100}%` }}
                  >
                    {t}w
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tooltip bar */}
      <div className="mt-3 min-h-[36px]">
        {tooltip ? (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: STORE_COLORS[tooltip.store] }}
            />
            <strong>{tooltip.store}</strong>
            <span className="text-slate-400">· {tooltip.group}</span>
            <span className="font-semibold">{tooltip.value.toFixed(1)} weeks</span>
            <span className="text-slate-400">
              (limit {tooltip.shortLimit}–{tooltip.longLimit}w)
            </span>
            <span className={`rounded-full px-2 py-0.5 font-semibold capitalize ${statusStyles[tooltip.status]}`}>
              {tooltip.status}
            </span>
          </div>
        ) : (
          <p className="text-xs text-slate-500">Hover or tap any dot to inspect weeks of cover and status.</p>
        )}
      </div>
    </div>
  );
}
