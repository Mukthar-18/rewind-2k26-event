import React, { useState } from 'react';
import {
  Copy,
  MessageSquarePlus,
  Send,
} from 'lucide-react';
import {
  ASSISTANT_PRESET_PROMPTS,
  ASSISTANT_THREADS,
} from '../data/curriculum';
import { AssistantMessage, AssistantThread } from '../types';
import { CodeBlock } from '../components/ui/Primitives';

interface AssistantInterfaceProps {
  onNotify: (type: 'success' | 'info', title: string, description?: string) => void;
}

export const AssistantInterface: React.FC<AssistantInterfaceProps> = ({ onNotify }) => {
  const [threads, setThreads] = useState<AssistantThread[]>(ASSISTANT_THREADS);
  const [activeId, setActiveId] = useState<string>(ASSISTANT_THREADS[0].id);
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === activeId) || threads[0];

  const handleSend = (promptText?: string) => {
    const text = (promptText ?? draft).trim();
    if (!text) return;

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: 'Just now',
    };

    const preset = ASSISTANT_PRESET_PROMPTS[text];
    const replyMsg: AssistantMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      content:
        preset?.content ||
        'This is an interface preview showing how CodeExplain structures guided explanations. When connected to a live tutor service, it breaks down your snippet step by step with targeted hints.',
      codeBlock: preset?.codeBlock,
      language: preset?.language,
      bullets: preset?.bullets || [
        'Break the problem into input, logic, and edge cases.',
        'Trace a small example by hand before adjusting loops.',
        'Try the Line-by-Line view to inspect each statement cleanly.',
      ],
      timestamp: 'Just now',
    };

    setThreads((prev) =>
      prev.map((th) =>
        th.id === activeThread.id
          ? { ...th, messages: [...th.messages, userMsg, replyMsg], updatedAt: 'Just now' }
          : th
      )
    );
    setDraft('');
  };

  const handleNewThread = () => {
    const next: AssistantThread = {
      id: `th-${Date.now()}`,
      title: 'New study conversation',
      topic: 'General',
      updatedAt: 'Just now',
      messages: [
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          content: 'Pick a prompt template below or type a question to preview the conversation layout.',
          timestamp: 'Now',
        },
      ],
    };
    setThreads((prev) => [next, ...prev]);
    setActiveId(next.id);
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            AI <span className="gradient-text">Assistant</span>
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Interface preview for guided coding Q&amp;A · Sample responses are stored locally with no live AI calls.
          </p>
        </div>
        <button
          type="button"
          onClick={handleNewThread}
          className="glass-card inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-blue-400/50 dark:text-slate-200 whitespace-nowrap"
        >
          <MessageSquarePlus className="h-4 w-4" />
          New Chat
        </button>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Thread history sidebar */}
        <aside className="glass-card rounded-2xl p-3 lg:col-span-4 xl:col-span-3">
          <p className="px-2 pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Recent conversations
          </p>
          <div className="space-y-1">
            {threads.map((th) => {
              const active = th.id === activeThread.id;
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setActiveId(th.id)}
                  className={`flex w-full flex-col rounded-xl px-3 py-2.5 text-left transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600/12 to-indigo-500/5 text-blue-900 ring-1 ring-blue-500/20 dark:from-blue-500/20 dark:text-blue-200'
                      : 'text-slate-700 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/5'
                  }`}
                >
                  <span className="truncate text-sm font-medium">{th.title}</span>
                  <span className="mt-0.5 text-xs text-slate-400">
                    {th.topic} · {th.updatedAt}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main chat pane */}
        <section className="glass-card flex min-h-[540px] flex-col rounded-2xl lg:col-span-8 xl:col-span-9">
          <div className="border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {activeThread.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeThread.topic} · Local UI preview
            </p>
          </div>

          <div className="thin-scroll flex-1 space-y-5 overflow-y-auto p-5">
            {activeThread.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`animate-reveal-up max-w-2xl rounded-2xl px-4 py-3.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20'
                      : 'border border-slate-200/70 bg-white/75 text-slate-800 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200'
                  }`}
                >
                  <p>{msg.content}</p>
                  {msg.codeBlock && (
                    <div className="mt-3">
                      <CodeBlock code={msg.codeBlock} />
                    </div>
                  )}
                  {msg.bullets && (
                    <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {msg.bullets.map((b) => (
                        <li key={b}>· {b}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2 px-1 text-[11px] text-slate-400">
                  <span>{msg.role === 'user' ? 'You' : 'Study Assistant'} · {msg.timestamp}</span>
                  {msg.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(msg.content).catch(() => {});
                        onNotify('success', 'Copied explanation');
                      }}
                      aria-label="Copy explanation"
                      className="hover:text-slate-700 dark:hover:text-slate-200"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Prompt starters + composer */}
          <div className="space-y-3 border-t border-slate-200/70 p-4 dark:border-slate-800/80">
            <div className="flex flex-wrap gap-2">
              {Object.keys(ASSISTANT_PRESET_PROMPTS).map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded-xl border border-slate-200/80 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-blue-400 hover:bg-white hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Type a question to preview the response layout..."
                aria-label="Ask a study question"
                className="flex-1 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/15 focus:outline-none dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-100"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="btn-premium inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-medium disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
                Send
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
