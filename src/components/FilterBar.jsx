import React from 'react';

export default function FilterBar({
  productGroups,
  stores,
  filters,
  onChange,
  onClear,
}) {
  const hasActiveFilters =
    filters.group !== 'All' ||
    filters.store !== 'All' ||
    filters.confidence !== 'All';

  return (
    <section
      aria-label="Dashboard filters"
      className="flex flex-col gap-3 rounded-xl border border-slate-800/90 bg-slate-900/90 p-3 shadow-[0_10px_30px_rgba(2,6,23,.18)] backdrop-blur sm:p-4 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:flex-1">
        <div>
          <label
            htmlFor="filter-group"
            className="mb-1 block text-xs font-medium text-slate-400"
          >
            Product group
          </label>
          <select
            id="filter-group"
            value={filters.group}
            onChange={(e) => onChange('group', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 shadow-sm hover:border-cyan-700/70 focus:border-cyan-500"
          >
            <option value="All">All product groups</option>
            {productGroups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-store"
            className="mb-1 block text-xs font-medium text-slate-400"
          >
            Store
          </label>
          <select
            id="filter-store"
            value={filters.store}
            onChange={(e) => onChange('store', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 shadow-sm hover:border-cyan-700/70 focus:border-cyan-500"
          >
            <option value="All">All stores</option>
            {stores.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-confidence"
            className="mb-1 block text-xs font-medium text-slate-400"
          >
            Confidence
          </label>
          <select
            id="filter-confidence"
            value={filters.confidence}
            onChange={(e) => onChange('confidence', e.target.value)}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 shadow-sm hover:border-cyan-700/70 focus:border-cyan-500"
          >
            <option value="All">All levels</option>
            <option value="Move now">Move now</option>
            <option value="Small trial">Small trial</option>
            <option value="Watch">Watch</option>
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={onClear}
        disabled={!hasActiveFilters}
        className={`min-h-10 self-start rounded-lg px-3 py-2 text-sm font-medium sm:self-auto ${
          hasActiveFilters
            ? 'text-cyan-300 hover:bg-cyan-950/50 underline underline-offset-2'
            : 'cursor-not-allowed text-slate-600'
        }`}
      >
        Clear filters
      </button>
    </section>
  );
}
