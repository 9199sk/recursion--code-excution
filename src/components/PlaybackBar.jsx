import React from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  Gauge,
} from 'lucide-react';

const ACTION_BADGES = {
  push: {
    label: 'PUSH',
    className: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
  },
  call1: {
    label: 'CALL 1',
    className: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  },
  call2: {
    label: 'CALL 2',
    className: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
  },
  print: {
    label: 'PRINT',
    className: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  },
  base_case: {
    label: 'BASE CASE',
    className: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
  },
  pop: {
    label: 'POP',
    className: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  },
};

const SPEED_OPTIONS = [
  { label: '0.5x', ms: 1200 },
  { label: '1x', ms: 650 },
  { label: '2x', ms: 320 },
  { label: '4x', ms: 140 },
];

export default function PlaybackBar({
  currentStepIndex,
  totalSteps,
  currentStep,
  isPlaying,
  onTogglePlay,
  onStepBack,
  onStepForward,
  onReset,
  onJumpEnd,
  onScrub,
  speedMs,
  onChangeSpeed,
}) {
  const maxIndex = Math.max(0, totalSteps - 1);
  const progressPercent = maxIndex > 0 ? (currentStepIndex / maxIndex) * 100 : 0;
  const badge = ACTION_BADGES[currentStep?.action] || ACTION_BADGES.push;

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-slate-900/80 backdrop-blur-md p-3.5 sm:px-5 shadow-lg shadow-black/25 space-y-3">
      {/* Explanation Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-800/80">
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          <span
            className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border tracking-wider ${badge.className}`}
          >
            {badge.label}
          </span>
          <p className="text-sm text-slate-200 leading-snug">
            {currentStep?.explanation}
          </p>
        </div>

        <div className="shrink-0 font-mono text-xs text-slate-400 self-end sm:self-center">
          Step <span className="text-white font-semibold">{currentStepIndex + 1}</span> /{' '}
          <span>{totalSteps}</span>
        </div>
      </div>

      {/* Controls + Timeline Scrubber */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 md:gap-4">
        {/* Transport Buttons */}
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={onReset}
            disabled={currentStepIndex === 0}
            title="Reset to start (Home)"
            className="p-2 rounded-xl border border-slate-700/70 bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onStepBack}
            disabled={currentStepIndex === 0}
            title="Step Back (←)"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-700/70 bg-slate-800/70 text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors text-xs font-medium"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            title="Play / Pause (Space)"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-xs shadow-md shadow-indigo-500/30 transition-all min-w-[90px]"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>{currentStepIndex >= maxIndex ? 'Replay' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onStepForward}
            disabled={currentStepIndex >= maxIndex}
            title="Step Forward (→)"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-700/70 bg-slate-800/70 text-slate-200 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors text-xs font-medium"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onJumpEnd}
            disabled={currentStepIndex >= maxIndex}
            title="Jump to end (End)"
            className="p-2 rounded-xl border border-slate-700/70 bg-slate-800/70 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Timeline Scrubber */}
        <div className="flex-1 flex items-center gap-3 px-1">
          <input
            type="range"
            min={0}
            max={maxIndex}
            value={currentStepIndex}
            onChange={(e) => onScrub(Number(e.target.value))}
            aria-label="Execution timeline scrubber"
            style={{
              background: `linear-gradient(to right, #6366f1 ${progressPercent}%, #1e293b ${progressPercent}%)`,
            }}
            className="timeline-slider w-full h-1.5 rounded-full"
          />
        </div>

        {/* Speed Controls */}
        <div className="flex items-center justify-center gap-1.5 shrink-0">
          <Gauge className="w-3.5 h-3.5 text-slate-400 mr-0.5" />
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-950/90 border border-slate-800">
            {SPEED_OPTIONS.map((opt) => {
              const active = speedMs === opt.ms;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => onChangeSpeed(opt.ms)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold transition-all ${
                    active
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
