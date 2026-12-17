import React from 'react';
import { ArrowUpDown, Download } from 'lucide-react';
import { formatInrExact, exportTransfersToCsv } from '../utils/formatters';

const CONFIDENCE_STYLES = {
  'Move now': 'bg-emerald-950/60 text-emerald-300 border-emerald-800',
  'Small trial': 'bg-amber-950/60 text-amber-300 border-amber-800',
  Watch: 'bg-slate-800 text-slate-300 border-slate-700',
};

export default function TransfersTable({
  transfers,
  sortConfig,
  onSort,
  visibleCount,
  onShowMore,
}) {
  const visibleRows = transfers.slice(0, visibleCount);
  const remaining = transfers.length - visibleRows.length;

  const renderSortIcon = (key) => {
    const active = sortConfig.key === key;
    return (
      <ArrowUpDown
        className={`ml-1 inline h-3.5 w-3.5 ${active ? 'text-cyan-300' : 'text-slate-500'}`}
      />
    );
  };

  return (
    <section
      aria-label="Suggested transfers"
      className="overflow-hidden rounded-xl border border-slate-800/90 bg-slate-900 shadow-[0_10px_30px_rgba(2,6,23,.18)]"
    >
      <div className="flex flex-col gap-3 border-b border-slate-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-50">Suggested transfers</h2>
          <p className="text-xs text-slate-400">
            Showing {visibleRows.length} of {transfers.length}
          </p>
        </div>

        <button
          type="button"
          onClick={() => exportTransfersToCsv(transfers)}
          disabled={transfers.length === 0}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm font-medium text-slate-300 shadow-sm hover:border-cyan-700/70 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          Download CSV
        </button>
      </div>

      {transfers.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-400">
          No transfers match these filters.
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3">Design</th>
                  <th className="px-4 py-3">Product group</th>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">To</th>
                  <th className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onSort('units')}
                      className="inline-flex items-center font-semibold uppercase tracking-wide hover:text-slate-100"
                    >
                      Units
                      {renderSortIcon('units')}
                    </button>
                  </th>
                  <th className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onSort('costValueInr')}
                      className="inline-flex items-center font-semibold uppercase tracking-wide hover:text-slate-100"
                    >
                      Cost value
                      {renderSortIcon('costValueInr')}
                    </button>
                  </th>
                  <th className="px-4 py-3">Confidence</th>
                  <th className="px-4 py-3">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {visibleRows.map((row, idx) => (
                  <tr key={`${row.design}-${idx}`} className="transition-colors hover:bg-cyan-950/20">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-50">
                      {row.design}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                      {row.productGroup}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-300">{row.from}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-300">{row.to}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-slate-100">
                      {row.units}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-slate-100">
                      {formatInrExact(row.costValueInr)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          CONFIDENCE_STYLES[row.confidence] || CONFIDENCE_STYLES.Watch
                        }`}
                      >
                        {row.confidence}
                      </span>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs leading-relaxed text-slate-400">
                      {row.why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {remaining > 0 && (
            <div className="border-t border-slate-800 p-4 text-center">
              <button
                type="button"
                onClick={onShowMore}
                className="rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-300 shadow-sm hover:bg-slate-800"
              >
                Show more ({remaining} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
