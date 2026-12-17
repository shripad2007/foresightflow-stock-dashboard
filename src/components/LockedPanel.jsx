import React, { useState } from 'react';
import { Lock, CheckCircle2, X } from 'lucide-react';

const SAMPLE_PRICE_CUTS = [
  { design: 'PA-1181', group: 'Paithani', suggestedCut: '15%', reason: 'Store C cover at 33.7 weeks' },
  { design: 'KA-1203', group: 'Kanjeevaram', suggestedCut: '10%', reason: 'Slow sell-through over 30 days' },
  { design: 'LE-1311', group: 'Lehengas', suggestedCut: '20%', reason: 'High end-of-season stock' },
];

export default function LockedPanel({ panel, isPaid, onUnlock }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <section
      aria-label={panel.title}
      className="relative overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-[0_10px_30px_rgba(2,6,23,.18)] sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-50">{panel.title}</h2>
        {isPaid && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950/60 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Unlocked
          </span>
        )}
      </div>

      {/* Content (blurred when locked) */}
      <div className={isPaid ? '' : 'pointer-events-none select-none blur-sm opacity-50'}>
        <div className="space-y-2">
          {SAMPLE_PRICE_CUTS.map((item) => (
            <div
              key={item.design}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm"
            >
              <div>
                <span className="font-semibold text-slate-100">{item.design}</span>
                  <span className="ml-2 text-slate-400">{item.group}</span>
                  <p className="text-xs text-slate-400">{item.reason}</p>
              </div>
              <span className="rounded-md bg-cyan-950 px-2.5 py-1 text-xs font-semibold text-cyan-300">
                Suggest {item.suggestedCut} off
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Lock Overlay */}
      {!isPaid && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/70 p-4 text-center backdrop-blur-[2px]">
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow">
            <Lock className="h-5 w-5" />
          </div>
          <p className="mb-3 text-sm font-medium text-slate-200">
            Unlock markdown recommendations for slow-moving stock
          </p>
          <button
            type="button"
            onClick={() => setDialogOpen(true)}
            className="min-h-10 rounded-lg bg-gradient-to-r from-cyan-400 to-teal-300 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_rgba(34,211,238,.18)] hover:brightness-110"
          >
            Unlock for ₹{panel.priceInr}
          </button>
        </div>
      )}

      {/* Confirmation Dialog */}
      {dialogOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
        >
          <div className="w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-5 shadow-xl">
            <div className="flex items-start justify-between gap-2">
              <h3 id="unlock-dialog-title" className="text-base font-semibold text-slate-50">
                Confirm unlock
              </h3>
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                aria-label="Close dialog"
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Enable <strong>{panel.title}</strong> for ₹{panel.priceInr}? (Demo mode — no real payment is charged.)
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDialogOpen(false)}
                className="rounded-lg border border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onUnlock();
                  setDialogOpen(false);
                }}
                className="rounded-lg bg-cyan-400 px-3.5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
              >
                Confirm &amp; unlock
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
