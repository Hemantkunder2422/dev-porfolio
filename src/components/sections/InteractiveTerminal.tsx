'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal as TerminalIcon,
  Play,
  CornerDownLeft,
  Sparkles,
  Trash2,
  CheckCircle,
} from 'lucide-react';
import { PORTFOLIO_DATA, TerminalCommand } from '@/data/portfolioData';

interface HistoryItem {
  command: string;
  output: TerminalCommand['output'];
}

export function InteractiveTerminal() {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'help',
      output: PORTFOLIO_DATA.terminalCommands.find((c) => c.command === 'help')!
        .output,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const executeCommand = (cmdStr: string) => {
    const cleanCmd = cmdStr.trim().toLowerCase();

    if (cleanCmd === 'clear') {
      setHistory([]);
      setInputValue('');
      return;
    }

    const found = PORTFOLIO_DATA.terminalCommands.find(
      (c) => c.command === cleanCmd
    );

    if (found) {
      setHistory((prev) => [...prev, { command: cleanCmd, output: found.output }]);
    } else {
      setHistory((prev) => [
        ...prev,
        {
          command: cleanCmd,
          output: [
            {
              type: 'text',
              content: `Command not recognized: "${cleanCmd}". Type "help" or click a prompt chip below.`,
            },
          ],
        },
      ]);
    }
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      executeCommand(inputValue);
    }
  };

  const promptChips = [
    'skills',
    'architecture',
    'ai-llm',
    'why-hire',
    'experience',
    'contact',
    'help',
    'clear',
  ];

  return (
    <section
      id="terminal"
      className="relative py-24 bg-[#030712] border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-mono uppercase tracking-wider mb-4">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Interactive Recruiter & Technical Console</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Test My Senior Skills Live
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Curious about my NestJS architecture, LLM pipelines, or remote
            collaboration workflows? Click any preset command or type into the terminal below.
          </p>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {promptChips.map((cmd) => (
            <button
              key={cmd}
              onClick={() => executeCommand(cmd)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 hover:text-white transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <Play className="w-3 h-3 text-emerald-400 fill-emerald-400" />
              <span>{cmd}</span>
            </button>
          ))}
        </div>

        {/* Terminal Box */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#080d1a] border border-white/15 shadow-2xl overflow-hidden font-mono"
        >
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-6 py-3.5 bg-slate-900/90 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs text-slate-400">
                hemant@kunder-portfolio:~ (zsh - Next.js 15 / NestJS)
              </span>
            </div>
            <button
              onClick={() => executeCommand('clear')}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
              title="Clear Console"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          </div>

          {/* Terminal Output Area */}
          <div className="p-6 sm:p-8 max-h-[480px] overflow-y-auto space-y-6 text-sm">
            {history.length === 0 && (
              <p className="text-slate-500 italic">
                Console cleared. Type &quot;help&quot; or click a prompt chip above to start.
              </p>
            )}

            {history.map((item, idx) => (
              <div key={idx} className="space-y-3">
                {/* Command input line */}
                <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                  <span className="text-emerald-400">hemant@senior-architect:~$</span>
                  <span>{item.command}</span>
                </div>

                {/* Command response output */}
                <div className="pl-4 border-l-2 border-cyan-500/30 space-y-2 text-slate-300">
                  {item.output.map((out, oIdx) => {
                    if (out.type === 'text') {
                      return (
                        <p key={oIdx} className="leading-relaxed">
                          {out.content}
                        </p>
                      );
                    }
                    if (out.type === 'list' && Array.isArray(out.content)) {
                      return (
                        <ul key={oIdx} className="space-y-1.5 list-none">
                          {out.content.map((li, lIdx) => (
                            <li
                              key={lIdx}
                              className="flex items-start gap-2 text-slate-300"
                            >
                              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{li}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    if (out.type === 'code') {
                      return (
                        <pre
                          key={oIdx}
                          className="p-4 rounded-xl bg-[#030712] border border-white/10 overflow-x-auto text-xs sm:text-sm text-cyan-300 font-mono leading-relaxed"
                        >
                          {out.content}
                        </pre>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Prompt Input */}
          <div className="flex items-center gap-2 px-6 py-4 bg-slate-900/60 border-t border-white/10">
            <span className="text-emerald-400 font-bold">~$</span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. skills, architecture, ai-llm, why-hire)..."
              className="flex-1 bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm font-mono"
            />
            <button
              onClick={() => inputValue.trim() && executeCommand(inputValue)}
              className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/40 transition-colors"
              title="Run Command"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
