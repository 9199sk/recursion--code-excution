import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Terminal, Pencil, Play, X, AlertCircle } from 'lucide-react';
import { getStarterTemplates } from '../engine/customCodeInterpreter';
import { LANGUAGES, getLanguageLabel } from '../engine/presets';

const KEYWORDS = new Set([
  'static',
  'public',
  'private',
  'protected',
  'final',
  'inline',
  'void',
  'if',
  'elif',
  'else',
  'for',
  'in',
  'while',
  'return',
  'pass',
  'def',
  'and',
  'or',
  'not',
  'int',
  'long',
  'short',
  'double',
  'float',
  'boolean',
  'bool',
  'String',
  'string',
  'char',
  'auto',
  'size_t',
  'function',
  'let',
  'const',
  'var',
  'true',
  'false',
  'null',
  'True',
  'False',
  'None',
  'using',
  'namespace',
  'std',
]);

const BUILTINS = new Set([
  'System.out.println',
  'System.out.print',
  'console.log',
  'printf',
  'cout',
  'endl',
  'print',
  'range',
]);

function highlightCodeLine(line, language) {
  const commentPattern = language === 'python' ? '#.*$' : '//.*$';
  const tokenRegex = new RegExp(
    `(${commentPattern}|\\s+|System\\.out\\.println|System\\.out\\.print|console\\.log|"(?:\\\\.|[^"])*"|'(?:\\\\.|[^'])*'|\\b(?:static|public|private|protected|final|inline|void|if|elif|else|for|in|while|return|pass|def|and|or|not|int|long|short|double|float|boolean|bool|String|string|char|auto|size_t|function|let|const|var|true|false|null|True|False|None|using|namespace|std|printf|cout|endl|print|range)\\b|\\b[A-Za-z_]\\w*(?=\\s*\\()|\\b\\d+(?:\\.\\d+)?\\b|[(){}[\\];,<=+\\-*/%!&|,:?.]+)`,
    'g'
  );
  const parts = line.split(tokenRegex).filter((part) => part !== '');

  return parts.map((part, idx) => {
    if (
      (language === 'python' && part.startsWith('#')) ||
      (language !== 'python' && part.startsWith('//'))
    ) {
      return (
        <span key={idx} className="text-slate-500 italic">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={idx} className="text-violet-400 font-medium">
          {part}
        </span>
      );
    }
    if (BUILTINS.has(part)) {
      return (
        <span key={idx} className="text-cyan-300">
          {part}
        </span>
      );
    }
    if (
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith("'") && part.endsWith("'"))
    ) {
      return (
        <span key={idx} className="text-emerald-300">
          {part}
        </span>
      );
    }
    if (/^\d+(?:\.\d+)?$/.test(part)) {
      return (
        <span key={idx} className="text-amber-300">
          {part}
        </span>
      );
    }
    if (/^[(){}[\];,<=+\-*/%!&|,:?.]+$/.test(part)) {
      return (
        <span key={idx} className="text-slate-400">
          {part}
        </span>
      );
    }
    if (/^[A-Za-z_]\w*$/.test(part) && parts[idx + 1]?.startsWith('(')) {
      return (
        <span key={idx} className="text-sky-300 font-medium">
          {part}
        </span>
      );
    }
    return (
      <span key={idx} className="text-slate-100">
        {part}
      </span>
    );
  });
}

const ACTION_HIGHLIGHT_COLORS = {
  push: 'bg-indigo-500/15 border-indigo-400',
  call1: 'bg-sky-500/15 border-sky-400',
  call2: 'bg-sky-500/15 border-sky-400',
  print: 'bg-emerald-500/15 border-emerald-400',
  base_case: 'bg-rose-500/15 border-rose-400',
  pop: 'bg-emerald-500/15 border-emerald-400',
};

export default function CodePanel({
  language,
  editorLanguage,
  onChangeEditorLanguage,
  codeLines,
  activeLine,
  action,
  topFrame,
  isCustomActive,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onApplyCustomCode,
  draftCode,
  onChangeDraftCode,
  draftArgs,
  onChangeDraftArgs,
  customError,
}) {
  const highlightClass =
    ACTION_HIGHLIGHT_COLORS[action] || 'bg-indigo-500/15 border-indigo-400';

  const draftLinesCount = Math.max(6, draftCode.split('\n').length);
  const starterTemplates = getStarterTemplates(editorLanguage);

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${draftCode.slice(0, start)}    ${draftCode.slice(end)}`;
      onChangeDraftCode(next);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onApplyCustomCode();
    }
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/75 backdrop-blur-sm overflow-hidden shadow-lg shadow-black/20">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800/80 bg-slate-900/90">
        <div className="flex items-center gap-2 min-w-0">
          <div className="p-1.5 rounded-lg bg-indigo-500/15 text-indigo-400 shrink-0">
            <Code2 className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-slate-100 tracking-tight whitespace-nowrap">
              {isEditing ? 'Custom Recursion Editor' : 'Code Execution'}
            </h2>
            {!isEditing && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-500/30">
                {getLanguageLabel(language)}
              </span>
            )}
            {isCustomActive && !isEditing && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-violet-500/15 text-violet-300 border border-violet-500/30">
                Custom
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isEditing ? (
            <>
              {topFrame ? (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-mono bg-slate-800 text-indigo-300 border border-slate-700/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                  {topFrame.label || `fun(${topFrame.n})`} · L{activeLine}
                </span>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  <Terminal className="w-3 h-3" />
                  Done
                </span>
              )}
              <button
                type="button"
                onClick={onStartEdit}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-300 hover:text-indigo-200 border border-indigo-500/35 transition-colors whitespace-nowrap"
                title="Write or edit your own recursive code"
              >
                <Pencil className="w-3 h-3" />
                <span>Edit Code</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <div className="p-3.5 space-y-3 bg-slate-950/50">
          {/* Editor Language Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800">
              {LANGUAGES.map((lang) => {
                const selected = lang.id === editorLanguage;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => onChangeEditorLanguage(lang.id)}
                    className={`px-2 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                      selected
                        ? 'bg-sky-500/25 text-sky-200 border border-sky-400/40'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {lang.shortLabel}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-slate-500 font-mono">
              Auto-detect enabled
            </span>
          </div>

          {/* Starter Templates for active language */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-400 mr-1">
              Starters:
            </span>
            {starterTemplates.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => {
                  onChangeDraftCode(tpl.code);
                  onChangeDraftArgs(tpl.args);
                }}
                className="px-2 py-1 rounded-md text-[11px] font-medium bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
              >
                {tpl.label}
              </button>
            ))}
          </div>

          {/* Code Editor */}
          <div className="relative flex rounded-xl border border-slate-800 bg-slate-950 overflow-hidden focus-within:border-indigo-500/70 focus-within:ring-1 focus-within:ring-indigo-500/40">
            <div
              aria-hidden="true"
              className="py-2.5 px-2.5 text-right font-mono text-xs leading-6 text-slate-600 bg-slate-900/70 border-r border-slate-800/80 select-none"
            >
              {Array.from({ length: draftLinesCount }, (_, idx) => (
                <div
                  key={idx + 1}
                  className={
                    customError?.line === idx + 1 ? 'text-rose-400 font-bold' : ''
                  }
                >
                  {idx + 1}
                </div>
              ))}
            </div>
            <textarea
              value={draftCode}
              onChange={(e) => onChangeDraftCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              rows={Math.min(12, Math.max(7, draftLinesCount))}
              aria-label="Custom recursive function code editor"
              placeholder={starterTemplates[0]?.code}
              className="w-full p-2.5 bg-transparent font-mono text-[12.5px] leading-6 text-slate-100 placeholder:text-slate-600 focus:outline-none resize-y"
            />
          </div>

          {/* Error Banner */}
          {customError && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <div>
                {customError.line && (
                  <span className="font-mono font-bold text-rose-300 mr-1.5">
                    Line {customError.line}:
                  </span>
                )}
                <span>{customError.message}</span>
              </div>
            </div>
          )}

          {/* Initial Arguments & Run Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-0.5">
            <div className="flex-1 flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5">
              <label
                htmlFor="custom-args-input"
                className="text-[11px] font-mono text-slate-400 whitespace-nowrap"
              >
                Input args:
              </label>
              <input
                id="custom-args-input"
                type="text"
                value={draftArgs}
                onChange={(e) => onChangeDraftArgs(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onApplyCustomCode();
                  }
                }}
                placeholder="e.g. 5 or 4, 2"
                className="w-full bg-transparent font-mono text-xs text-slate-100 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onApplyCustomCode}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold shadow-md shadow-indigo-500/25 transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Run &amp; Visualize</span>
            </button>
          </div>

          <p className="text-[11px] text-slate-500">
            Supports <strong>Java</strong> (<code className="text-slate-400">System.out.println</code>),{' '}
            <strong>C</strong> (<code className="text-slate-400">printf</code>),{' '}
            <strong>C++</strong> (<code className="text-slate-400">cout &lt;&lt;</code>),{' '}
            <strong>JS</strong> (<code className="text-slate-400">console.log</code>), and{' '}
            <strong>Python</strong> (<code className="text-slate-400">def / print</code>).
          </p>
        </div>
      ) : (
        <div className="p-3 overflow-x-auto max-h-[300px] overflow-y-auto">
          <div className="font-mono text-[13px] leading-7 select-text">
            {codeLines.map((line, index) => {
              const lineNumber = index + 1;
              const isActive = lineNumber === activeLine;

              return (
                <div
                  key={lineNumber}
                  className={`relative flex items-center rounded-lg px-2.5 py-0.5 transition-colors duration-150 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:bg-slate-800/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-code-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-lg border-l-2 ${highlightClass} pointer-events-none`}
                    />
                  )}

                  <span
                    className={`relative z-10 w-6 shrink-0 text-right mr-3 text-xs select-none ${
                      isActive ? 'text-indigo-300 font-semibold' : 'text-slate-600'
                    }`}
                  >
                    {lineNumber}
                  </span>

                  <span className="relative z-10 w-4 shrink-0 mr-1.5 flex items-center justify-center">
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="text-indigo-400 text-xs font-bold"
                      >
                        ▶
                      </motion.span>
                    )}
                  </span>

                  <pre className="relative z-10 whitespace-pre font-mono">
                    {highlightCodeLine(line, language)}
                  </pre>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
