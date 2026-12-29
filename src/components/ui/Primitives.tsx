import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { ToastMessage } from '../../types';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={onCancel}
    >
      <div
        className="animate-modal-in glass-card w-full max-w-md rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 id="confirm-dialog-title" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2 text-sm font-medium text-white shadow-sm transition-all active:scale-[0.98] whitespace-nowrap ${
              destructive
                ? 'bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500'
                : 'btn-premium'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;
  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-toast-in glass-card flex items-start gap-3 rounded-2xl p-4 shadow-xl"
        >
          {toast.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />}
          {toast.type === 'error' && <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />}
          {toast.type === 'info' && <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{toast.description}</p>
            )}
            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={toast.onAction}
                className="mt-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                {toast.actionLabel}
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}) => (
  <div className="glass-card flex flex-col items-center justify-center rounded-2xl border-dashed border-slate-300/80 px-6 py-16 text-center dark:border-slate-700/80">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-indigo-500/15 text-blue-600 dark:text-blue-400">
      {icon}
    </div>
    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">{title}</h3>
    <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">{description}</p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="btn-premium mt-6 rounded-xl px-5 py-2.5 text-sm font-medium whitespace-nowrap"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading content">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="glass-card rounded-2xl p-5"
      >
        <div className="skeleton h-3.5 w-28 rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="skeleton mt-3 h-5 w-4/5 rounded-md bg-slate-200 dark:bg-slate-800" />
        <div className="skeleton mt-2 h-4 w-full rounded-md bg-slate-100 dark:bg-slate-800/70" />
        <div className="skeleton mt-1.5 h-4 w-2/3 rounded-md bg-slate-100 dark:bg-slate-800/70" />
        <div className="mt-6 flex items-center justify-between">
          <div className="skeleton h-3.5 w-20 rounded-md bg-slate-200 dark:bg-slate-800" />
          <div className="skeleton h-8 w-24 rounded-xl bg-slate-200 dark:bg-slate-800" />
        </div>
      </div>
    ))}
  </div>
);

function highlightCodeToken(line: string): React.ReactNode {
  const keywords = /\b(def|return|if|elif|else|for|in|while|not|const|let|public|class|private|final|void|int|double|long|static|new|this|true|false|null|and|or)\b/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = keywords.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    parts.push(
      <span key={match.index} className="text-sky-300 font-medium">
        {match[0]}
      </span>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts.length ? parts : line || ' ';
}

interface CodeBlockProps {
  code: string;
  highlightLine?: number;
  maxHeight?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, highlightLine, maxHeight }) => {
  const lines = code.split('\n');
  return (
    <div
      className={`thin-scroll overflow-auto rounded-2xl border border-slate-800/90 bg-[#090F1E] text-slate-100 shadow-lg ${maxHeight ?? ''}`}
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
        </div>
        <span className="font-mono tabular-nums">{lines.length} lines</span>
      </div>
      <pre className="p-4 text-[13px] leading-6 font-mono">
        {lines.map((line, i) => {
          const lineNum = i + 1;
          const active = highlightLine === lineNum;
          return (
            <div
              key={lineNum}
              className={`-mx-4 flex px-4 transition-colors duration-150 ${
                active
                  ? 'bg-gradient-to-r from-blue-500/25 via-indigo-500/15 to-transparent text-white'
                  : 'hover:bg-white/[0.03]'
              }`}
            >
              <span className="mr-4 w-6 shrink-0 select-none text-right text-slate-500 tabular-nums">
                {lineNum}
              </span>
              <span className="whitespace-pre">
                {highlightCodeToken(line)}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
};
