import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, ArrowUp } from 'lucide-react';

function formatBranch(branch) {
  if (branch === 'root') return 'root';
  if (branch === 'left') return 'call #1';
  if (branch === 'right') return 'call #2';
  if (typeof branch === 'string' && branch.startsWith('child-')) {
    return `call #${branch.slice(6)}`;
  }
  return branch;
}

export default function CallStackPanel({ stack, maxDepth }) {
  return (
    <section className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-sm overflow-hidden shadow-lg shadow-black/20 flex-1 min-h-[260px]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-amber-500/15 text-amber-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100 tracking-tight">
              LIFO Call Stack
            </h2>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/70">
            Frames: {stack.length} / {maxDepth + 1}
          </span>
        </div>
      </div>

      <div className="flex-1 p-3.5 flex flex-col justify-end overflow-y-auto">
        {stack.length === 0 ? (
          <div className="my-auto flex flex-col items-center justify-center text-center py-8 px-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/40">
            <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 mb-2.5">
              <ArrowUp className="w-4 h-4" />
            </div>
            <p className="text-sm font-medium text-slate-300">Call Stack Empty</p>
            <p className="text-xs text-slate-500 mt-1">
              All stack frames have completed and popped off in LIFO order.
            </p>
          </div>
        ) : (
          <div className="flex flex-col-reverse gap-2">
            <AnimatePresence initial={false} mode="popLayout">
              {stack.map((frame, index) => {
                const isTop = index === stack.length - 1;
                const isBaseCase = frame.statusLabel.includes('Base case');

                const frameStyle = isTop
                  ? isBaseCase
                    ? 'border-rose-500/60 bg-rose-500/12 shadow-[0_0_20px_-6px_rgba(244,63,94,0.45)]'
                    : 'border-indigo-500/70 bg-indigo-500/15 shadow-[0_0_22px_-6px_rgba(99,102,241,0.5)]'
                  : 'border-amber-500/35 bg-amber-500/8';

                return (
                  <motion.div
                    key={frame.id}
                    layout
                    initial={{ opacity: 0, y: -22, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className={`relative rounded-xl border px-3.5 py-2.5 transition-colors ${frameStyle}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md truncate ${
                            isTop
                              ? isBaseCase
                                ? 'bg-rose-500/25 text-rose-200 border border-rose-400/40'
                                : 'bg-indigo-500/30 text-indigo-100 border border-indigo-400/40'
                              : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                          }`}
                        >
                          {frame.label || `fun(${frame.n})`}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider shrink-0">
                          {formatBranch(frame.branch)}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                          isTop
                            ? isBaseCase
                              ? 'bg-rose-500/25 text-rose-300'
                              : 'bg-indigo-500/25 text-indigo-200'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {isTop ? 'TOP · ACTIVE' : 'WAITING'}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs text-slate-300 truncate font-mono">
                      {frame.statusLabel}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-500 px-1 pt-1 border-t border-slate-800/70">
              <span>Bottom of Stack</span>
              <span>LIFO ↑</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
