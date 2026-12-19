import React from 'react';
import { GitBranch, Sparkles, Pencil } from 'lucide-react';
import { PRESETS, LANGUAGES } from '../engine/presets';

export default function HeaderBar({
  language,
  onChangeLanguage,
  presetId,
  onSelectPreset,
  isCustomActive,
  customEntryLabel,
  customParamCount,
  onOpenCustomEditor,
  n,
  onChangeN,
  totalNodes,
  totalSteps,
  maxDepth,
}) {
  const activePreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
  const nOptions = isCustomActive
    ? [1, 2, 3, 4, 5, 6]
    : Array.from(
        { length: activePreset.maxN - activePreset.minN + 1 },
        (_, i) => activePreset.minN + i
      );

  const canShowQuickN = !isCustomActive || (customParamCount === 1 && n !== null);

  return (
    <header className="border-b border-slate-800/80 bg-slate-900/70 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
              <GitBranch className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  RecursionViz
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  <Sparkles className="w-2.5 h-2.5" />
                  Live Trace
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Synchronized Code, Tree, Call Stack &amp; Console Execution
              </p>
            </div>
          </div>

          {/* Mobile quick metrics */}
          <div className="flex xl:hidden items-center gap-2 text-xs font-mono text-slate-400">
            <span className="px-2 py-1 rounded-md bg-slate-800/80 border border-slate-700/60">
              {totalNodes} nodes
            </span>
          </div>
        </div>

        {/* Controls: Language + Preset + N + Stats */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center p-1 rounded-xl bg-slate-950/90 border border-slate-800"
            role="group"
            aria-label="Programming language"
          >
            {LANGUAGES.map((lang) => {
              const selected = lang.id === language;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onChangeLanguage(lang.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    selected
                      ? 'bg-sky-500/25 text-sky-200 border border-sky-400/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  {lang.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Preset Selector */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="preset-select"
              className="text-xs font-medium text-slate-400 whitespace-nowrap"
            >
              Preset
            </label>
            <select
              id="preset-select"
              value={presetId}
              onChange={(e) => onSelectPreset(e.target.value)}
              className="bg-slate-950/90 border border-slate-700/80 text-slate-100 text-xs font-medium rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500 transition-all cursor-pointer"
            >
              {PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.name}
                </option>
              ))}
              <option value="custom">Custom Recursion Code...</option>
            </select>
          </div>

          {/* n Selector or active custom call pill */}
          {canShowQuickN ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-400 font-mono">
                n =
              </span>
              <div
                className="inline-flex items-center p-1 rounded-xl bg-slate-950/90 border border-slate-800"
                role="group"
                aria-label="Input parameter n"
              >
                {nOptions.map((val) => {
                  const selected = val === n;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onChangeN(val)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-all ${
                        selected
                          ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/40'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenCustomEditor}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/90 border border-slate-700/80 text-xs font-mono text-indigo-300 hover:border-indigo-500/60 transition-colors"
            >
              <span>{customEntryLabel}</span>
              <Pencil className="w-3 h-3 text-slate-400" />
            </button>
          )}

          {/* Trace Metrics */}
          <div className="hidden 2xl:flex items-center gap-2 pl-2 border-l border-slate-800 text-[11px] font-mono text-slate-400">
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50">
              Nodes: <strong className="text-slate-200">{totalNodes}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50">
              Max Depth: <strong className="text-slate-200">{maxDepth + 1}</strong>
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50">
              Steps: <strong className="text-slate-200">{totalSteps}</strong>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
