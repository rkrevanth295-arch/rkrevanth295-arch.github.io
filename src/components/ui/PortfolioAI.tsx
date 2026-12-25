import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  Search,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import {
  queryPortfolioAI,
  STARTER_PROMPTS,
  type AiActionLink,
} from '@/lib/portfolioAi';
import { GitHubIcon, LinkedInIcon } from './Icons';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: string[];
  actions?: AiActionLink[];
  followUps?: string[];
}

interface PortfolioAIProps {
  open: boolean;
  initialMode?: 'ai' | 'command';
  onOpenChange: (open: boolean) => void;
  onSelectMode: (mode: 'ai' | 'command') => void;
}

export function PortfolioAI({
  open,
  initialMode = 'ai',
  onOpenChange,
  onSelectMode,
}: PortfolioAIProps) {
  const [input, setInput] = useState('');
  const [commandQuery, setCommandQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi — I'm Revanth's portfolio assistant. Ask me anything about his backend & AI projects (Wobble, Sunvai, AgentOS, PersonalRAG), technical stack, internships at KGRCET & CBIT, or availability.`,
      sources: ['Portfolio Knowledge Base'],
      followUps: STARTER_PROMPTS.slice(0, 3),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onSelectMode('command');
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange, onSelectMode]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendQuestion = (questionText: string) => {
    const clean = questionText.trim();
    if (!clean) return;

    const result = queryPortfolioAI(clean);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: clean },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: result.answer,
        sources: result.sources,
        actions: result.actions,
        followUps: result.followUps,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  }, []);

  const navigateTo = useCallback(
    (href: string, external?: boolean) => {
      if (external) {
        window.open(href, '_blank', 'noopener,noreferrer');
        return;
      }
      onOpenChange(false);
      const id = href.replace(/^#/, '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [onOpenChange]
  );

  const commandItems = useMemo(() => {
    const q = commandQuery.toLowerCase().trim();
    const sections = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Sections',
      label: `Jump to ${item.label}`,
      meta: `#${item.id}`,
      run: () => navigateTo(`#${item.id}`),
    }));

    const projectLinks = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `${p.name} — ${p.category}`,
      meta: p.status,
      run: () => navigateTo(`#project-${p.id}`),
    }));

    const utilities = [
      {
        id: 'util-ai',
        group: 'Actions',
        label: 'Talk to Revanth’s AI Assistant',
        meta: 'AI Chat',
        run: () => onSelectMode('ai'),
      },
      {
        id: 'util-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied rkrevanth295@gmail.com' : `Copy Email (${PROFILE.email})`,
        meta: 'Clipboard',
        run: handleCopyEmail,
      },
      {
        id: 'util-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        meta: 'PDF',
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = 'Revanth_Kaushik_Raskas_Resume.pdf';
          link.click();
        },
      },
      ...(PROFILE.githubUrl
        ? [
            {
              id: 'util-gh',
              group: 'Links',
              label: 'Open GitHub Profile',
              meta: '@rkrevanth295-arch',
              run: () => navigateTo(PROFILE.githubUrl, true),
            },
          ]
        : []),
      ...(PROFILE.linkedinUrl
        ? [
            {
              id: 'util-li',
              group: 'Links',
              label: 'Open LinkedIn Profile',
              meta: 'External',
              run: () => navigateTo(PROFILE.linkedinUrl, true),
            },
          ]
        : []),
    ];

    const all = [...utilities, ...projectLinks, ...sections];
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q)
    );
  }, [commandQuery, copiedEmail, handleCopyEmail, navigateTo, onSelectMode]);

  return (
    <>
      {/* Floating Bottom-Right Talk to My AI Launcher */}
      <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            onSelectMode('ai');
            onOpenChange(true);
          }}
          aria-label="Talk to Revanth's AI"
          className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-blue-500/40 bg-[#0D121C]/95 px-4 py-2.5 text-xs font-medium text-zinc-100 shadow-2xl shadow-black/70 backdrop-blur-md transition-all hover:border-blue-400/70 hover:bg-[#131B2B]"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-violet-500 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span>Talk to My AI</span>
          <kbd className="hidden rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline-block">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Portfolio AI Assistant and Command Palette"
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B0E14] shadow-2xl shadow-black"
            >
              {/* Top Mode Switcher Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0E131D] px-4 py-3">
                <div className="inline-flex rounded-lg border border-white/[0.08] bg-[#08090C] p-0.5">
                  <button
                    type="button"
                    onClick={() => onSelectMode('ai')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 font-mono text-xs transition-colors ${
                      initialMode === 'ai'
                        ? 'bg-blue-500/20 text-blue-200'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Bot className="h-3.5 w-3.5" />
                    Talk to My AI
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectMode('command')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 font-mono text-xs transition-colors ${
                      initialMode === 'command'
                        ? 'bg-violet-500/20 text-violet-200'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Command className="h-3.5 w-3.5" />
                    Quick Jump
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-zinc-400 sm:inline-flex">
                    Grounded in Portfolio Data
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    aria-label="Close assistant"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {initialMode === 'ai' ? (
                <>
                  {/* Conversation Stream */}
                  <div
                    ref={scrollRef}
                    className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5"
                  >
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-3 ${
                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        {msg.role === 'assistant' ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/15 text-blue-300">
                            <Sparkles className="h-3.5 w-3.5" />
                          </div>
                        ) : null}

                        <div
                          className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-blue-500 text-white'
                              : 'border border-white/[0.08] bg-[#111622] text-zinc-200'
                          }`}
                        >
                          <p className="whitespace-pre-line">{msg.text}</p>

                          {msg.sources && msg.sources.length > 0 ? (
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-2.5">
                              {msg.sources.map((src) => (
                                <span
                                  key={src}
                                  className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                                >
                                  {src}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          {msg.actions && msg.actions.length > 0 ? (
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {msg.actions.map((act) => (
                                <button
                                  key={act.label}
                                  type="button"
                                  onClick={() => navigateTo(act.href, act.external)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] text-blue-200 transition-colors hover:bg-blue-500/20"
                                >
                                  {act.label}
                                  {act.external ? (
                                    <ExternalLink className="h-3 w-3" />
                                  ) : (
                                    <ArrowRight className="h-3 w-3" />
                                  )}
                                </button>
                              ))}
                            </div>
                          ) : null}

                          {msg.followUps && msg.followUps.length > 0 ? (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {msg.followUps.map((q) => (
                                <button
                                  key={q}
                                  type="button"
                                  onClick={() => sendQuestion(q)}
                                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-left text-[11px] text-zinc-300 transition-colors hover:border-blue-400/40 hover:text-white"
                                >
                                  {q}
                                </button>
                              ))}
                            </div>
                          ) : null}
                        </div>

                        {msg.role === 'user' ? (
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-300">
                            <User className="h-3.5 w-3.5" />
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center gap-2 border-t border-white/[0.08] bg-[#0D1119] p-3 sm:px-4"
                  >
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about Wobble, AgentOS, FastAPI, AI Security, internships..."
                      className="min-h-[42px] flex-1 rounded-xl border border-white/10 bg-[#08090C] px-3.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500/60 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Send question"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-blue-500 px-4 text-xs font-medium text-white transition-colors hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Ask
                    </button>
                  </form>
                </>
              ) : (
                /* Command Palette Mode */
                <div className="flex flex-col overflow-hidden">
                  <div className="flex items-center gap-2.5 border-b border-white/[0.06] px-4 py-3">
                    <Search className="h-4 w-4 text-zinc-500" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={commandQuery}
                      onChange={(e) => setCommandQuery(e.target.value)}
                      placeholder="Type a section, project, or action..."
                      className="w-full bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div className="max-h-[55vh] space-y-1 overflow-y-auto p-2.5">
                    {commandItems.length === 0 ? (
                      <p className="p-6 text-center text-xs text-zinc-500">
                        No matching commands. Switch to “Talk to My AI” to ask any question.
                      </p>
                    ) : (
                      commandItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.run}
                          className="flex min-h-[42px] w-full items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm text-zinc-200 transition-colors hover:bg-white/[0.06]"
                        >
                          <span className="flex items-center gap-2.5">
                            {item.id === 'util-email' ? (
                              copiedEmail ? (
                                <Check className="h-4 w-4 text-blue-400" />
                              ) : (
                                <Copy className="h-4 w-4 text-zinc-400" />
                              )
                            ) : item.id === 'util-resume' ? (
                              <Download className="h-4 w-4 text-blue-400" />
                            ) : item.id === 'util-gh' ? (
                              <GitHubIcon className="h-4 w-4 text-zinc-300" />
                            ) : item.id === 'util-li' ? (
                              <LinkedInIcon className="h-4 w-4 text-zinc-300" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                            )}
                            <span>{item.label}</span>
                          </span>
                          <span className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                            {item.meta}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
