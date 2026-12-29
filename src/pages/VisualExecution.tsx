import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { VISUAL_TRACES } from '../data/curriculum';

export const VisualExecution: React.FC = () => {
  const [traceId, setTraceId] = useState(VISUAL_TRACES[0].id);
  const trace = VISUAL_TRACES.find((t) => t.id === traceId) || VISUAL_TRACES[0];

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1100);

  const current = trace.steps[stepIdx] || trace.steps[0];
  const isLast = stepIdx >= trace.steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (isLast) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(trace.steps.length - 1, prev + 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, speedMs, isLast, trace.steps.length]);

  const handleChangeTrace = (id: string) => {
    setPlaying(false);
    setTraceId(id);
    setStepIdx(0);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Visual Code <span className="gradient-text">Execution</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
            Step through program execution to inspect active pointers, live variables, and the call stack.
          </p>
        </div>

        <div className="glass-card flex flex-wrap items-center gap-1 rounded-2xl p-1.5">
          {VISUAL_TRACES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleChangeTrace(t.id)}
              className={`rounded-xl px-3.5 py-1.5 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                traceId === t.id
                  ? 'btn-premium shadow-sm'
                  : 'text-slate-600 hover:bg-slate-900/5 dark:text-slate-400 dark:hover:bg-white/5'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>
      </header>

      {/* Playback Controls Deck */}
      <section className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.max(0, i - 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" />
            Step Back
          </button>
          <button
            type="button"
            onClick={() => {
              if (isLast) {
                setStepIdx(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Pause' : isLast ? 'Replay' : 'Play'}
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() => {
              setPlaying(false);
              setStepIdx((i) => Math.min(trace.steps.length - 1, i + 1));
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            Step Forward
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span>Speed:</span>
            <input
              type="range"
              min={450}
              max={2000}
              step={150}
              value={2450 - speedMs}
              onChange={(e) => setSpeedMs(2450 - Number(e.target.value))}
              aria-label="Playback speed"
              className="w-24 accent-blue-600"
            />
            <span className="w-12 tabular-nums font-mono">{(speedMs / 1000).toFixed(1)}s</span>
          </label>
          <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            Step {stepIdx + 1} / {trace.steps.length}
          </span>
        </div>
      </section>

      {/* Two-zone Execution Stage */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Zone: Code & Active Execution Line */}
        <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E] shadow-xl lg:col-span-5">
          <div className="border-b border-slate-800/90 px-4 py-3 text-xs text-slate-400">
            {trace.description}
          </div>
          <div className="thin-scroll flex-1 overflow-x-auto py-4 font-mono text-[13px] leading-7">
            {trace.code.map((line, i) => {
              const ln = i + 1;
              const active = current.lineNumber === ln;
              return (
                <div
                  key={ln}
                  className={`flex px-4 transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-blue-500/30 via-indigo-500/15 to-transparent text-white'
                      : 'text-slate-300'
                  }`}
                >
                  <span className="mr-3 w-5 shrink-0 select-none text-right text-slate-500 tabular-nums">
                    {active ? '→' : ln}
                  </span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              );
            })}
          </div>
          <div className="border-t border-slate-800/90 bg-[#060B16] px-4 py-3 text-xs text-slate-300">
            <span className="font-semibold text-sky-300">Current action: </span>
            {current.action}
          </div>
        </section>

        {/* Right Zone: Visual Memory, Variables & Call Stack */}
        <section className="space-y-4 lg:col-span-7">
          {/* Array Pointer Visualization (if present) */}
          {current.arrayState && (
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Array memory: <span className="font-mono">{current.arrayState.label}</span>
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Target = 19
                </span>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-2">
                {current.arrayState.values.map((val, idx) => {
                  const isActive = current.arrayState?.activeIndices.includes(idx);
                  const ptrLabel = current.arrayState?.pointerLabels?.[idx];
                  return (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <span className="h-4 text-[11px] font-semibold text-blue-600 dark:text-sky-400">
                        {ptrLabel || ''}
                      </span>
                      <div
                        className={`flex h-12 w-full items-center justify-center rounded-xl border font-mono text-sm font-semibold tabular-nums transition-all duration-300 ${
                          ptrLabel === 'FOUND'
                            ? 'scale-105 border-emerald-500 bg-emerald-500/15 text-emerald-700 shadow-md shadow-emerald-500/20 dark:text-emerald-200'
                            : isActive
                            ? 'scale-[1.03] border-blue-500 bg-blue-500/12 text-blue-900 shadow-md shadow-blue-500/15 dark:text-sky-200'
                            : 'border-slate-200/80 bg-white/60 text-slate-600 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-300'
                        }`}
                      >
                        {val}
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        [{idx}]
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Variables table */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Variables in scope
              </h2>
              <table className="mt-3 w-full text-left text-xs">
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                  {Object.entries(current.variables).map(([name, val]) => (
                    <tr key={name}>
                      <td className="py-2 pr-3 font-mono font-medium text-slate-600 dark:text-slate-400">
                        {name}
                      </td>
                      <td className="py-2 text-right font-mono font-semibold text-slate-900 tabular-nums dark:text-white">
                        {val}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Call Stack */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Call stack ({current.callStack.length})
              </h2>
              <div className="mt-3 flex flex-col-reverse gap-2">
                {current.callStack.map((frame, i) => {
                  const top = i === current.callStack.length - 1;
                  return (
                    <div
                      key={`${frame}-${i}`}
                      className={`rounded-xl border px-3.5 py-2 font-mono text-xs transition-all duration-200 ${
                        top
                          ? 'border-blue-500 bg-blue-500/12 font-semibold text-blue-900 shadow-sm dark:border-blue-400 dark:text-sky-200'
                          : 'border-slate-200/70 bg-white/50 text-slate-600 dark:border-slate-700/70 dark:bg-slate-800/60 dark:text-slate-300'
                      }`}
                    >
                      {frame} {top ? '← active' : ''}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Trace Output */}
          <div className="glass-card rounded-2xl p-5">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Execution trace output
            </h2>
            <div className="mt-3 min-h-[72px] rounded-xl bg-slate-950/90 p-3.5 font-mono text-xs text-sky-200">
              {current.output.length === 0 ? (
                <span className="font-sans text-slate-400">No output printed at this step yet.</span>
              ) : (
                current.output.map((line, i) => <div key={i}>{line}</div>)
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
