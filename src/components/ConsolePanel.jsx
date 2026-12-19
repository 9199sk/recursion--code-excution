import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, Copy, Check } from 'lucide-react';

export default function ConsolePanel({ consoleOutput, consoleMeta }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (consoleOutput.length === 0) return;
    navigator.clipboard?.writeText(consoleOutput.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-sm overflow-hidden shadow-lg shadow-black/20">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/80 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100 tracking-tight">
              Console Output
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-800 text-emerald-300 border border-slate-700/70">
            {consoleOutput.length} {consoleOutput.length === 1 ? 'line' : 'lines'}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            disabled={consoleOutput.length === 0}
            title="Copy console output"
            className="p-1.5 rounded-lg border border-slate-700/70 bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      <div className="p-3.5 bg-slate-950/70 min-h-[124px] max-h-[210px] overflow-y-auto font-mono text-xs">
        {consoleOutput.length === 0 ? (
          <div className="h-[88px] flex items-center justify-center text-slate-500 italic">
            No output printed yet. Step through to watch console output appear...
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              <AnimatePresence initial={false}>
                {consoleOutput.map((val, idx) => {
                  const meta = consoleMeta?.[idx];
                  const isLatest = idx === consoleOutput.length - 1;
                  return (
                    <motion.div
                      key={`${meta?.stepIndex ?? idx}-${idx}`}
                      initial={{ opacity: 0, scale: 0.75, y: 6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                      title={
                        meta
                          ? `Output #${idx + 1} from node ${meta.nodeId} at step ${meta.stepIndex}`
                          : `Output #${idx + 1}`
                      }
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
                        isLatest
                          ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-[0_0_12px_-3px_rgba(16,185,129,0.5)]'
                          : 'bg-slate-900 border-slate-700/80 text-slate-200'
                      }`}
                    >
                      <span className="text-[10px] text-slate-500">#{idx + 1}</span>
                      <span className="font-bold text-sm">{val}</span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center gap-2">
              <span className="text-emerald-400 select-none">&gt;</span>
              <span className="text-slate-300 tracking-wide break-all">
                {consoleOutput.join('  ')}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
