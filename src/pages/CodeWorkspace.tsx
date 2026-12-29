import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  ListChecks,
  Loader2,
  NotebookPen,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { CODE_EXAMPLES } from '../data/curriculum';
import { CodeExample, PageId } from '../types';
import { ConfirmDialog } from '../components/ui/Primitives';

interface CodeWorkspaceProps {
  initialExampleId?: string;
  onNotify: (type: 'success' | 'error' | 'info', title: string, description?: string) => void;
  onSaveSnapshotNote: (example: CodeExample, code: string) => void;
  onNavigate: (page: PageId, context?: { exampleId?: string }) => void;
}

export const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({
  initialExampleId,
  onNotify,
  onSaveSnapshotNote,
  onNavigate,
}) => {
  const initialEx = CODE_EXAMPLES.find((e) => e.id === initialExampleId) || CODE_EXAMPLES[0];
  const [selectedId, setSelectedId] = useState(initialEx.id);
  const example = CODE_EXAMPLES.find((e) => e.id === selectedId) || CODE_EXAMPLES[0];

  const [code, setCode] = useState(example.code);
  const [activeLine, setActiveLine] = useState(example.lines[0]?.lineNumber || 1);
  const [runState, setRunState] = useState<'idle' | 'running' | 'success' | 'error'>('success');
  const [outputTab, setOutputTab] = useState<'output' | 'problems'>('output');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (initialExampleId) {
      const next = CODE_EXAMPLES.find((e) => e.id === initialExampleId);
      if (next) {
        setSelectedId(next.id);
        setCode(next.code);
        setActiveLine(next.lines[0]?.lineNumber || 1);
        setRunState('idle');
      }
    }
  }, [initialExampleId]);

  const handleSelectExample = (id: string) => {
    const next = CODE_EXAMPLES.find((e) => e.id === id);
    if (!next) return;
    setSelectedId(id);
    setCode(next.code);
    setActiveLine(next.lines[0]?.lineNumber || 1);
    setRunState('idle');
    setOutputTab('output');
  };

  const handleRun = (forceError = false) => {
    setRunState('running');
    window.setTimeout(() => {
      if (forceError && example.simulatedError) {
        setRunState('error');
        setOutputTab('problems');
        setActiveLine(example.simulatedError.line);
        onNotify('error', 'Simulated error detected', `Line ${example.simulatedError.line}: inspect the hint below.`);
      } else {
        setRunState('success');
        setOutputTab('output');
        onNotify('success', 'Execution preview updated', 'Showing sample output for this template.');
      }
    }, 320);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    onNotify('success', 'Code copied to clipboard');
  };

  const handleReset = () => {
    setCode(example.code);
    setRunState('idle');
    setOutputTab('output');
    setConfirmReset(false);
    onNotify('info', 'Workspace reset', 'Restored original starter code.');
  };

  const lineInfo =
    example.lines.find((l) => l.lineNumber === activeLine) || example.lines[0];
  const lineCount = code.split('\n').length;

  return (
    <div className="space-y-4">
      {/* Header & Execution Controls Toolbar */}
      <header className="glass-card flex flex-col justify-between gap-3 rounded-2xl p-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white whitespace-nowrap">
            Code <span className="gradient-text">Workspace</span>
          </h1>
          <select
            value={selectedId}
            onChange={(e) => handleSelectExample(e.target.value)}
            aria-label="Choose code template"
            className="max-w-[260px] rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          >
            {CODE_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {ex.language} — {ex.title}
              </option>
            ))}
          </select>
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
            UI preview · Simulated output
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleRun(false)}
            disabled={runState === 'running'}
            className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium disabled:opacity-60 whitespace-nowrap"
          >
            {runState === 'running' ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Play className="h-4 w-4" />
            )}
            Run Preview
          </button>
          <button
            type="button"
            onClick={() => handleRun(true)}
            disabled={runState === 'running'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 whitespace-nowrap"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            Error State
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy code"
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSaveSnapshotNote(example, code)}
            aria-label="Save snapshot to notes"
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <NotebookPen className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            aria-label="Reset code"
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Split Workspace: Editor + Explanation Panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Code Editor Area */}
        <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090F1E] shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800/90 px-4 py-2.5 text-xs text-slate-400">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </div>
              <span className="font-mono">{example.language.toLowerCase()}_snippet</span>
            </div>
            <span className="tabular-nums">{lineCount} lines · Line {activeLine} selected</span>
          </div>
          <div className="relative flex min-h-[340px] flex-1 font-mono text-[13px] leading-6">
            {/* Clickable line gutter */}
            <div className="thin-scroll select-none border-r border-slate-800/80 bg-[#060B16] py-4 text-right text-slate-500">
              {Array.from({ length: lineCount }).map((_, idx) => {
                const ln = idx + 1;
                const active = activeLine === ln;
                const hasError = runState === 'error' && example.simulatedError?.line === ln;
                return (
                  <button
                    key={ln}
                    type="button"
                    onClick={() => setActiveLine(ln)}
                    className={`block w-11 px-3 text-right tabular-nums transition-colors ${
                      hasError
                        ? 'bg-red-500/20 font-semibold text-red-400'
                        : active
                        ? 'bg-blue-500/25 font-semibold text-sky-300'
                        : 'hover:text-slate-300'
                    }`}
                    aria-label={`Inspect line ${ln}`}
                  >
                    {ln}
                  </button>
                );
              })}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onClick={(e) => {
                const pos = e.currentTarget.selectionStart;
                const lineNum = e.currentTarget.value.slice(0, pos).split('\n').length;
                setActiveLine(lineNum);
              }}
              onKeyUp={(e) => {
                const pos = e.currentTarget.selectionStart;
                const lineNum = e.currentTarget.value.slice(0, pos).split('\n').length;
                setActiveLine(lineNum);
              }}
              spellCheck={false}
              aria-label="Code editor"
              className="thin-scroll w-full flex-1 resize-none bg-transparent p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
            />
          </div>
        </section>

        {/* Explanation Panel */}
        <aside className="glass-card flex flex-col rounded-2xl lg:col-span-5">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3.5 dark:border-slate-800/80">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Explanation Panel
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('explain', { exampleId: example.id })}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-sky-400"
            >
              <ListChecks className="h-3.5 w-3.5" />
              Full Line-by-Line
            </button>
          </div>

          <div className="flex-1 space-y-4 p-5">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-sky-400">
                Active line {activeLine} · {lineInfo?.concept || 'Overview'}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                {lineInfo?.title || example.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {lineInfo?.explanation || example.explanationSummary}
              </p>
            </div>

            {lineInfo?.pitfall && (
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 p-3.5 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                <p className="font-semibold">Common mistake to watch for</p>
                <p className="mt-1 text-xs leading-relaxed">{lineInfo.pitfall}</p>
              </div>
            )}

            <div className="border-t border-slate-200/60 pt-4 dark:border-slate-800/70">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Program summary
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {example.explanationSummary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                disabled={activeLine <= 1}
                onClick={() => setActiveLine((l) => Math.max(1, l - 1))}
                className="rounded-xl border border-slate-200/80 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-all hover:bg-white disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200"
              >
                Previous Line
              </button>
              <button
                type="button"
                disabled={activeLine >= lineCount}
                onClick={() => setActiveLine((l) => Math.min(lineCount, l + 1))}
                className="btn-premium rounded-xl px-3.5 py-1.5 text-xs font-medium disabled:opacity-40"
              >
                Next Line
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Output & Diagnostics Console */}
      <section className="glass-card rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 dark:border-slate-800">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setOutputTab('output')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                outputTab === 'output'
                  ? 'bg-slate-900 text-white dark:bg-blue-600'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Output
            </button>
            <button
              type="button"
              onClick={() => setOutputTab('problems')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                outputTab === 'problems'
                  ? 'bg-slate-900 text-white dark:bg-blue-600'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
              }`}
            >
              Problems ({runState === 'error' ? 1 : 0})
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRunState('idle')}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>

        <div className="min-h-[112px] p-4 font-mono text-sm">
          {runState === 'running' && (
            <div className="flex items-center gap-2 text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Preparing simulated output...</span>
            </div>
          )}

          {runState === 'idle' && (
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
              Click <span className="font-medium text-slate-700 dark:text-slate-200">Run Preview</span> to view expected sample output, or <span className="font-medium text-slate-700 dark:text-slate-200">Error State</span> to inspect how debugging feedback appears.
            </p>
          )}

          {runState === 'success' && outputTab === 'output' && (
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 font-sans text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Sample run completed cleanly</span>
              </div>
              <pre className="whitespace-pre-wrap text-[13px] text-slate-800 dark:text-slate-100">
                {example.expectedOutput}
              </pre>
            </div>
          )}

          {runState === 'success' && outputTab === 'problems' && (
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
              No syntax or logic warnings reported for this preview.
            </p>
          )}

          {runState === 'error' && example.simulatedError && (
            <div className="space-y-2 rounded-lg border border-red-200 bg-red-50 p-3.5 font-sans dark:border-red-900/60 dark:bg-red-950/30">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-700 dark:text-red-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>Line {example.simulatedError.line}: {example.simulatedError.message}</span>
              </div>
              <p className="text-xs leading-relaxed text-red-700/90 dark:text-red-200">
                <span className="font-semibold">Suggested fix: </span>
                {example.simulatedError.hint}
              </p>
            </div>
          )}
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset workspace code?"
        description="Any edits you made in the editor will be replaced with the original starter snippet."
        confirmLabel="Reset Code"
        destructive
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};
