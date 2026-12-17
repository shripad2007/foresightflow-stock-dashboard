import React, { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Info } from 'lucide-react';
import KpiCards from './components/KpiCards';
import FilterBar from './components/FilterBar';
import WeeksOfCoverChart from './components/WeeksOfCoverChart';
import StoreSharesChart from './components/StoreSharesChart';
import TransfersTable from './components/TransfersTable';
import LockedPanel from './components/LockedPanel';

const TABS = ['Stock', 'Price', 'Suppliers', 'Exports'];

function readFiltersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    group: params.get('group') || 'All',
    store: params.get('store') || 'All',
    confidence: params.get('confidence') || 'All',
  };
}

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeTab, setActiveTab] = useState('Stock');
  const [filters, setFilters] = useState(readFiltersFromUrl);
  const [sortConfig, setSortConfig] = useState({ key: 'costValueInr', direction: 'desc' });
  const [visibleCount, setVisibleCount] = useState(10);
  const [isPaid, setIsPaid] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/stock_dashboard.json');
      if (!res.ok) throw new Error(`Failed to load dashboard data (${res.status})`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Sync filters to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.group !== 'All') params.set('group', filters.group);
    if (filters.store !== 'All') params.set('store', filters.store);
    if (filters.confidence !== 'All') params.set('confidence', filters.confidence);
    const qs = params.toString();
    const newUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setVisibleCount(10);
  };

  const handleClearFilters = () => {
    setFilters({ group: 'All', store: 'All', confidence: 'All' });
    setVisibleCount(10);
  };

  const handleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'desc' ? 'asc' : 'desc' }
        : { key, direction: 'desc' }
    );
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      setActiveTab(TABS[(idx + 1) % TABS.length]);
    } else if (e.key === 'ArrowLeft') {
      setActiveTab(TABS[(idx - 1 + TABS.length) % TABS.length]);
    }
  };

  const filteredProductGroups = useMemo(() => {
    if (!data) return [];
    if (filters.group === 'All') return data.productGroups;
    return data.productGroups.filter((pg) => pg.name === filters.group);
  }, [data, filters.group]);

  const filteredTransfers = useMemo(() => {
    if (!data) return [];
    const list = data.transfers.filter((t) => {
      if (filters.group !== 'All' && t.productGroup !== filters.group) return false;
      if (filters.store !== 'All' && t.from !== filters.store && t.to !== filters.store) return false;
      if (filters.confidence !== 'All' && t.confidence !== filters.confidence) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      const diff = a[sortConfig.key] - b[sortConfig.key];
      return sortConfig.direction === 'asc' ? diff : -diff;
    });
  }, [data, filters, sortConfig]);

  const summary = useMemo(() => {
    const units = filteredTransfers.reduce((sum, t) => sum + t.units, 0);
    const designs = filteredTransfers.length;
    const readyNow = filteredTransfers.filter((t) => t.confidence === 'Move now').length;
    return { units, designs, readyNow };
  }, [filteredTransfers]);

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto max-w-7xl space-y-5 px-3 py-4 sm:space-y-6 sm:px-6 sm:py-6 lg:px-8">
        {/* Header */}
        <header className="space-y-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Stock, price and supplier decisions
              </h1>
              <p className="mt-1 text-sm text-slate-400">ForesightFlow · Weekly store transfer overview</p>
            </div>
            {/* Testing toggle for isPaid */}
            <label className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-300 shadow-[0_8px_30px_rgba(0,0,0,.18)] backdrop-blur sm:self-auto">
              <input
                type="checkbox"
                checked={isPaid}
                onChange={(e) => setIsPaid(e.target.checked)}
                className="h-3.5 w-3.5 rounded accent-cyan-400"
              />
              isPaid preview
            </label>
          </div>

          <div
            role="note"
            className="flex items-start gap-2.5 rounded-xl border border-amber-700/50 bg-gradient-to-r from-amber-950/50 to-slate-900/50 px-3.5 py-2.5 text-xs text-amber-100 shadow-sm sm:items-center sm:text-sm"
          >
            <Info className="h-4 w-4 shrink-0 text-amber-400" />
            <span>This page uses sample data. All designs, stores, and numbers are illustrative.</span>
          </div>
        </header>

        {/* Loading / Error states */}
        {loading && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-12 text-center shadow-sm">
            <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-400" />
            <p className="text-sm font-medium text-slate-300">Loading stock dashboard data…</p>
          </div>
        )}

        {error && !loading && (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-xl border border-red-800/70 bg-red-950/40 p-8 text-center"
          >
            <AlertCircle className="h-7 w-7 text-red-400" />
            <p className="text-sm font-semibold text-red-200">{error}</p>
            <button
              type="button"
              onClick={loadData}
              className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <>
            {/* Filter Bar */}
            <FilterBar
              productGroups={data.productGroups.map((pg) => pg.name)}
              stores={data.stores}
              filters={filters}
              onChange={handleFilterChange}
              onClear={handleClearFilters}
            />

            {/* KPI Cards */}
            <KpiCards kpis={data.kpis} />

            {/* Tabs */}
            <nav
              role="tablist"
              aria-label="Dashboard sections"
              className="flex gap-1 overflow-x-auto rounded-t-xl border-b border-slate-800 bg-slate-950/30 px-1 pt-1"
            >
              {TABS.map((tab, idx) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`min-w-fit whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors sm:px-5 ${
                      isActive
                        ? 'border-cyan-400 text-cyan-300'
                        : 'border-transparent text-slate-400 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </nav>

            {activeTab !== 'Stock' ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/80 p-8 text-center shadow-sm sm:p-12">
                <h2 className="text-lg font-semibold text-slate-100">{activeTab}</h2>
                <p className="mt-1 text-sm text-slate-400">Coming soon.</p>
              </div>
            ) : (
              <main className="space-y-5">
                {/* Summary sentence */}
                <p className="rounded-xl border border-cyan-800/50 bg-gradient-to-r from-cyan-950/40 via-slate-900/80 to-teal-950/30 px-4 py-3.5 text-sm leading-6 text-slate-200 shadow-sm">
                  {summary.designs === 0 ? (
                    'No transfers match these filters.'
                  ) : (
                    <>
                      The rules suggest moving{' '}
                      <strong className="font-semibold text-slate-50">{summary.units} units</strong>{' '}
                      across{' '}
                      <strong className="font-semibold text-slate-50">{summary.designs} designs</strong>
                      , of which{' '}
                      <strong className="font-semibold text-emerald-400">
                        {summary.readyNow} are ready to move now
                      </strong>
                      .
                    </>
                  )}
                </p>

                {/* Charts grid */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <WeeksOfCoverChart
                      productGroups={filteredProductGroups}
                      stores={data.stores}
                      selectedStore={filters.store}
                    />
                  </div>
                  <div>
                    <StoreSharesChart storeShares={data.storeShares} />
                  </div>
                </div>

                {/* Suggested transfers table */}
                <TransfersTable
                  transfers={filteredTransfers}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                  visibleCount={visibleCount}
                  onShowMore={() => setVisibleCount((prev) => prev + 10)}
                />

                {/* Locked panel */}
                <LockedPanel
                  panel={data.lockedPanel}
                  isPaid={isPaid}
                  onUnlock={() => setIsPaid(true)}
                />
              </main>
            )}
          </>
        )}
      </div>
    </div>
  );
}
