import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { generateExecutionTrace, generateCustomTrace } from './engine/recursionEngine';
import { getPresetById, buildPresetCodeLines } from './engine/presets';
import { getStarterTemplates } from './engine/customCodeInterpreter';
import HeaderBar from './components/HeaderBar';
import PlaybackBar from './components/PlaybackBar';
import CodePanel from './components/CodePanel';
import CallStackPanel from './components/CallStackPanel';
import RecursionTreePanel from './components/RecursionTreePanel';
import ConsolePanel from './components/ConsolePanel';
import SeoInfoSection from './components/SeoInfoSection';

export default function App() {
  const [language, setLanguage] = useState('java');
  const [presetId, setPresetId] = useState('post-order');
  const [n, setN] = useState(5);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(650);

  // Custom code state
  const [isEditingCode, setIsEditingCode] = useState(false);
  const [editorLanguage, setEditorLanguage] = useState('java');
  const [draftCode, setDraftCode] = useState('');
  const [draftArgs, setDraftArgs] = useState('5');
  const [customTrace, setCustomTrace] = useState(null);
  const [appliedCustomCode, setAppliedCustomCode] = useState('');
  const [customError, setCustomError] = useState(null);

  const presetTrace = useMemo(
    () =>
      generateExecutionTrace(
        n,
        presetId === 'custom' ? 'post-order' : presetId,
        language
      ),
    [n, presetId, language]
  );

  const trace = presetId === 'custom' && customTrace ? customTrace : presetTrace;
  const { steps, tree, preset } = trace;
  const maxStepIndex = Math.max(0, steps.length - 1);
  const safeStepIndex = Math.min(currentStepIndex, maxStepIndex);
  const currentStep = steps[safeStepIndex];

  const handleStartEdit = useCallback(() => {
    setIsPlaying(false);
    setCustomError(null);
    setEditorLanguage(language);
    setDraftCode(
      presetId === 'custom' && appliedCustomCode
        ? appliedCustomCode
        : preset.codeLines.join('\n')
    );
    setDraftArgs(
      presetId === 'custom' && customTrace?.initialArgsText
        ? customTrace.initialArgsText
        : String(n)
    );
    setIsEditingCode(true);
  }, [language, presetId, appliedCustomCode, preset.codeLines, customTrace, n]);

  const handleCancelEdit = useCallback(() => {
    setCustomError(null);
    setIsEditingCode(false);
  }, []);

  const handleChangeEditorLanguage = useCallback(
    (nextLang) => {
      setEditorLanguage(nextLang);
      setCustomError(null);
      if (presetId !== 'custom') {
        const currentPreset = getPresetById(presetId);
        setDraftCode(buildPresetCodeLines(currentPreset, nextLang).join('\n'));
      } else {
        const tpls = getStarterTemplates(nextLang);
        if (tpls[0]) {
          setDraftCode(tpls[0].code);
          setDraftArgs(tpls[0].args);
        }
      }
    },
    [presetId]
  );

  const handleChangeLanguage = useCallback(
    (nextLang) => {
      if (isEditingCode) {
        handleChangeEditorLanguage(nextLang);
        return;
      }

      if (presetId === 'custom') {
        setLanguage(nextLang);
        setEditorLanguage(nextLang);
        const tpls = getStarterTemplates(nextLang);
        setDraftCode(tpls[0]?.code || '');
        setDraftArgs(tpls[0]?.args || '5');
        setCustomError(null);
        setIsEditingCode(true);
        setIsPlaying(false);
        return;
      }

      setLanguage(nextLang);
      setCurrentStepIndex(0);
      setIsPlaying(false);
    },
    [isEditingCode, presetId, handleChangeEditorLanguage]
  );

  const handleApplyCustomCode = useCallback(() => {
    try {
      const nextTrace = generateCustomTrace(draftCode, draftArgs, editorLanguage);
      setCustomTrace(nextTrace);
      setAppliedCustomCode(draftCode);
      setLanguage(nextTrace.language || editorLanguage);
      setPresetId('custom');
      if (nextTrace.n !== null) {
        setN(nextTrace.n);
      }
      setCustomError(null);
      setIsEditingCode(false);
      setCurrentStepIndex(0);
      setIsPlaying(false);
    } catch (err) {
      setCustomError({
        message: err.message || 'Could not parse or execute custom code.',
        line: err.line || null,
      });
    }
  }, [draftCode, draftArgs, editorLanguage]);

  const handleSelectPreset = useCallback(
    (nextPresetId) => {
      if (nextPresetId === 'custom') {
        handleStartEdit();
        return;
      }
      const nextPreset = getPresetById(nextPresetId);
      setPresetId(nextPreset.id);
      setN((prevN) => Math.max(nextPreset.minN, Math.min(nextPreset.maxN, prevN)));
      setIsEditingCode(false);
      setCustomError(null);
      setCurrentStepIndex(0);
      setIsPlaying(false);
    },
    [handleStartEdit]
  );

  const handleChangeN = useCallback(
    (nextN) => {
      if (presetId === 'custom' && appliedCustomCode) {
        try {
          const nextTrace = generateCustomTrace(
            appliedCustomCode,
            String(nextN),
            language
          );
          setCustomTrace(nextTrace);
          setDraftArgs(String(nextN));
          setN(nextN);
          setCurrentStepIndex(0);
          setIsPlaying(false);
          setCustomError(null);
        } catch (err) {
          setCustomError({
            message: err.message || 'Failed to run with new n value.',
            line: err.line || null,
          });
          setIsEditingCode(true);
        }
        return;
      }
      setN(nextN);
      setCurrentStepIndex(0);
      setIsPlaying(false);
    },
    [presetId, appliedCustomCode, language]
  );

  const handleStepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.min(maxStepIndex, prev + 1));
  }, [maxStepIndex]);

  const handleStepBack = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
  }, []);

  const handleJumpEnd = useCallback(() => {
    setIsPlaying(false);
    setCurrentStepIndex(maxStepIndex);
  }, [maxStepIndex]);

  const handleScrub = useCallback(
    (index) => {
      setIsPlaying(false);
      setCurrentStepIndex(Math.max(0, Math.min(maxStepIndex, index)));
    },
    [maxStepIndex]
  );

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) return false;
      if (safeStepIndex >= maxStepIndex) {
        setCurrentStepIndex(0);
      }
      return true;
    });
  }, [safeStepIndex, maxStepIndex]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return undefined;

    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev >= maxStepIndex) {
          setIsPlaying(false);
          return prev;
        }
        const next = prev + 1;
        if (next >= maxStepIndex) {
          setIsPlaying(false);
        }
        return next;
      });
    }, speedMs);

    return () => clearInterval(timer);
  }, [isPlaying, speedMs, maxStepIndex]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'select' || tag === 'input' || tag === 'textarea') return;

      if (e.code === 'ArrowRight') {
        e.preventDefault();
        handleStepForward();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handleStepBack();
      } else if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.code === 'Home') {
        e.preventDefault();
        handleReset();
      } else if (e.code === 'End') {
        e.preventDefault();
        handleJumpEnd();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepForward, handleStepBack, handleTogglePlay, handleReset, handleJumpEnd]);

  const topFrame =
    currentStep?.stack?.length > 0
      ? currentStep.stack[currentStep.stack.length - 1]
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <HeaderBar
        language={isEditingCode ? editorLanguage : language}
        onChangeLanguage={handleChangeLanguage}
        presetId={presetId}
        onSelectPreset={handleSelectPreset}
        isCustomActive={presetId === 'custom'}
        customEntryLabel={
          trace.entryName
            ? `${trace.entryName}(${trace.initialArgsText})`
            : 'Custom'
        }
        customParamCount={trace.paramCount ?? 1}
        onOpenCustomEditor={handleStartEdit}
        n={trace.isCustom ? trace.n : n}
        onChangeN={handleChangeN}
        totalNodes={tree.nodeList.length}
        totalSteps={steps.length}
        maxDepth={tree.maxDepth}
      />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-4 flex flex-col gap-4">
        <PlaybackBar
          currentStepIndex={safeStepIndex}
          totalSteps={steps.length}
          currentStep={currentStep}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          onStepBack={handleStepBack}
          onStepForward={handleStepForward}
          onReset={handleReset}
          onJumpEnd={handleJumpEnd}
          onScrub={handleScrub}
          speedMs={speedMs}
          onChangeSpeed={setSpeedMs}
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 flex-1 items-stretch">
          {/* Left Column: Code Execution / Editor + LIFO Call Stack */}
          <div className="xl:col-span-4 flex flex-col gap-4">
            <CodePanel
              language={trace.language || language}
              editorLanguage={editorLanguage}
              onChangeEditorLanguage={handleChangeEditorLanguage}
              codeLines={preset.codeLines}
              activeLine={currentStep?.activeLine}
              action={currentStep?.action}
              topFrame={topFrame}
              isCustomActive={presetId === 'custom'}
              isEditing={isEditingCode}
              onStartEdit={handleStartEdit}
              onCancelEdit={handleCancelEdit}
              onApplyCustomCode={handleApplyCustomCode}
              draftCode={draftCode}
              onChangeDraftCode={(val) => {
                setDraftCode(val);
                if (customError) setCustomError(null);
              }}
              draftArgs={draftArgs}
              onChangeDraftArgs={(val) => {
                setDraftArgs(val);
                if (customError) setCustomError(null);
              }}
              customError={customError}
            />
            <CallStackPanel
              stack={currentStep?.stack || []}
              maxDepth={tree.maxDepth}
            />
          </div>

          {/* Right Column: Recursion Tree + Console Output */}
          <div className="xl:col-span-8 flex flex-col gap-4">
            <div className="flex-1 flex flex-col">
              <RecursionTreePanel
                tree={tree}
                treeState={currentStep?.treeState || {}}
                activeNodeId={currentStep?.activeNodeId}
              />
            </div>
            <ConsolePanel
              consoleOutput={currentStep?.consoleOutput || []}
              consoleMeta={currentStep?.consoleMeta || []}
            />
          </div>
        </div>

        <SeoInfoSection />

        <footer className="pt-1 pb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <p>{preset.description}</p>
          <p className="font-mono">
            Shortcuts: ← Back · Space Play/Pause · → Forward · Click tree node to inspect
          </p>
        </footer>
      </main>
    </div>
  );
}
