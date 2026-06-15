import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Sparkles, HelpCircle, Heart, BookOpen, AlertCircle, RefreshCw } from "lucide-react";

interface Message {
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested initial prompts for navigation / FAQs
  const suggestions = [
    { label: "Volunteer Info", query: "How can I register as a volunteer?" },
    { label: "Make a Donation", query: "Help me find where to donate to your campaigns" },
    { label: "Internships", query: "What internships do you offer?" },
    { label: "Verify Certificate", query: "Where do I verify my certificate?" }
  ];

  // Initialize with a welcome message if empty
  useEffect(() => {
    if (messages.length === 0) {
      const saved = localStorage.getItem("nayepankh_chat_history");
      if (saved) {
        try {
          setMessages(JSON.parse(saved));
        } catch (e) {
          loadWelcome();
        }
      } else {
        loadWelcome();
      }
    }
  }, []);

  // Save history to localstorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("nayepankh_chat_history", JSON.stringify(messages));
    }
  }, [messages]);

  const loadWelcome = () => {
    setMessages([
      {
        role: "model",
        text: "Namaste! 🙏 Welcome to NayePankh Foundation. I am your NGO Assistant.\n\nI can help you:\n- Answer **FAQs about our programs**\n- Guide you to our [Volunteer Portal](/volunteer)\n- Help you explore [Internships](/internship)\n- Direct you to [Fundraising Campaigns](/campaigns) to donate!\n\nHow can I serve you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    setErrorStatus(null);
    const userMessage: Message = {
      role: "user",
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      // Map frontend history into backend structure
      const historyPayload = messages.map((m) => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage.text,
          history: historyPayload
        })
      });

      if (!res.ok) {
        throw new Error("Server responded with an error");
      }

      const data = await res.json();
      
      const assistantMessage: Message = {
        role: "model",
        text: data.text || "I apologize, I didn't receive a response. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error(err);
      setErrorStatus("Failed to send message. Please verify connection and retry.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const clearHistory = () => {
    localStorage.removeItem("nayepankh_chat_history");
    loadWelcome();
  };

  // Simple custom Markdown parser
  const parseMarkdownHtml = (text: string) => {
    const lines = text.split("\n");
    return (
      <div className="space-y-1.5 text-[12px] md:text-[13px] leading-relaxed font-sans text-slate-800 dark:text-zinc-200">
        {lines.map((line, lineIdx) => {
          const isBullet = line.trim().startsWith("- ") || line.trim().startsWith("* ");
          const cleanLine = isBullet ? line.trim().substring(2) : line;
          
          let parts = [cleanLine];
          let elements: React.ReactNode[] = [];
          
          // Match bold: **text** and internal links: [text](/path) or [text](http...)
          const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
          let match;
          let lastIndex = 0;
          let segmentIdx = 0;

          while ((match = regex.exec(cleanLine)) !== null) {
            const matchStart = match.index;
            const matchText = match[0];
            
            // Text before match
            if (matchStart > lastIndex) {
              elements.push(<span key={`text-${segmentIdx++}`}>{cleanLine.substring(lastIndex, matchStart)}</span>);
            }

            if (matchText.startsWith("**") && matchText.endsWith("**")) {
              elements.push(
                <strong key={`bold-${segmentIdx++}`} className="font-bold text-slate-950 dark:text-white">
                  {matchText.substring(2, matchText.length - 2)}
                </strong>
              );
            } else if (matchText.startsWith("[")) {
              const closingBracket = matchText.indexOf("]");
              const linkText = matchText.substring(1, closingBracket);
              const linkUrl = matchText.substring(closingBracket + 2, matchText.length - 1);
              const isInternal = linkUrl.startsWith("/");

              if (isInternal) {
                elements.push(
                  <Link
                    key={`link-${segmentIdx++}`}
                    to={linkUrl}
                    onClick={() => setIsOpen(false)}
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline underline-offset-2 decoration-2"
                  >
                    {linkText}
                  </Link>
                );
              } else {
                elements.push(
                  <a
                    key={`link-${segmentIdx++}`}
                    href={linkUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="text-emerald-500 dark:text-emerald-400 font-bold hover:underline underline-offset-2 decoration-2 inline-flex items-center gap-0.5"
                  >
                    {linkText}
                  </a>
                );
              }
            }
            lastIndex = regex.lastIndex;
          }

          if (lastIndex < cleanLine.length) {
            elements.push(<span key={`text-${segmentIdx++}`}>{cleanLine.substring(lastIndex)}</span>);
          }

          const lineContent = elements.length === 0 ? cleanLine : <>{elements}</>;

          if (isBullet) {
            return (
              <div key={lineIdx} className="flex gap-2 items-start pl-2">
                <span className="text-emerald-500 mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="flex-1">{lineContent}</span>
              </div>
            );
          }

          if (line.trim() === "") {
            return <div key={lineIdx} className="h-1" />;
          }

          return <p key={lineIdx}>{lineContent}</p>;
        })}
      </div>
    );
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white shadow-2xl shadow-emerald-500/30 cursor-pointer focus:outline-none relative group"
          id="ai-assistant-fab"
          aria-label="Ask AI Assistant"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageSquare className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <span className="absolute right-16 bg-slate-900 border border-slate-800 text-xs text-white font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-md hidden sm:block">
            Ask NayePankh AI Assistant ✨
          </span>
        </motion.button>
      </div>

      {/* Floating Chat Drawer/Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-24 right-4 md:right-6 w-[calc(100vw-2rem)] sm:w-96 h-[550px] bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden"
            id="ai-assistant-container"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                  <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold tracking-tight">NayePankh AI</h3>
                  <span className="text-[10px] text-emerald-100 font-mono tracking-widest uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping inline-block" />
                    Online Guide
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={clearHistory}
                  className="p-1 px-1.5 text-[10px] font-semibold bg-white/10 hover:bg-white/20 rounded text-emerald-50 hover:text-white transition-all flex items-center gap-1"
                  title="Clear Chat History"
                >
                  <RefreshCw className="w-2.5 h-2.5" />
                  Reset
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 text-emerald-100 hover:text-white hover:bg-white/10 rounded-full transition-all"
                  aria-label="Close Chat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-zinc-900/10 scrolling-touch">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm transition-all ${
                      message.role === "user"
                        ? "bg-slate-900 text-white dark:bg-zinc-800 dark:text-zinc-50 rounded-br-none"
                        : "bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-bl-none text-slate-800 dark:text-zinc-200"
                    }`}
                  >
                    {/* Render message segment text / formatted elements */}
                    {message.role === "model" ? (
                      parseMarkdownHtml(message.text)
                    ) : (
                      <p className="text-xs md:text-sm font-medium whitespace-pre-line leading-relaxed">
                        {message.text}
                      </p>
                    )}
                    <span
                      className={`text-[9px] mt-1.5 block text-right font-mono ${
                        message.role === "user" ? "text-slate-400" : "text-slate-400 dark:text-zinc-500"
                      }`}
                    >
                      {message.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-800 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce duration-300" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce duration-300" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce duration-300" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}

              {errorStatus && (
                <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 p-3 rounded-xl flex items-start gap-2 text-rose-600 dark:text-rose-400 text-xs">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">{errorStatus}</span>
                    <button
                      onClick={() => {
                        const lastUserMsg = [...messages].reverse().find((m) => m.role === "user");
                        if (lastUserMsg) {
                          handleSend(lastUserMsg.text);
                        }
                      }}
                      className="block mt-1 bg-rose-600 hover:bg-rose-500 text-white font-bold px-2 py-1 rounded text-[10px] pointer-events-auto cursor-pointer"
                    >
                      Retry now
                    </button>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions list */}
            {messages.length === 1 && !isLoading && (
              <div className="px-4 py-2 bg-slate-50 dark:bg-zinc-900/30 border-t border-slate-100 dark:border-zinc-900/80">
                <span className="text-[10px] font-bold text-slate-400 tracking-wider font-mono uppercase mb-1.5 block">Suggested Questions</span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s.query)}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 text-slate-600 dark:text-zinc-300 rounded-full transition-all text-left truncate cursor-pointer shadow-sm"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Suggestions can also stay as tiny labels below the message list */}
            {messages.length > 1 && !isLoading && (
              <div className="px-3 py-1 bg-white dark:bg-zinc-950 flex gap-1 overflow-x-auto scrollbar-none border-t border-slate-100 dark:border-zinc-900 text-nowrap">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(s.query)}
                    className="px-2 py-0.5 text-[9px] font-bold bg-slate-50 dark:bg-zinc-900/60 text-slate-500 dark:text-zinc-400 hover:text-emerald-600 border border-slate-100 dark:border-zinc-800 rounded-md cursor-pointer flex-shrink-0"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 bg-white dark:bg-zinc-950 border-t border-slate-100 dark:border-zinc-900 flex gap-2 items-center"
            >
              <input
                type="text"
                placeholder="Ask NayePankh AI assistant..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                className="flex-1 text-xs md:text-sm px-3.5 py-2 md:py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 hover:border-slate-300 dark:hover:border-zinc-700 dark:text-zinc-100 disabled:opacity-60 transition-all font-sans"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40 disabled:hover:bg-emerald-600 dark:disabled:hover:bg-emerald-500 transition-all flex items-center justify-center cursor-pointer shadow-md"
                aria-label="Send Message"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
