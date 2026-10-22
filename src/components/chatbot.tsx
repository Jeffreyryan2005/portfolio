"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

const defaultResponses: Record<string, string> = {
  experience:
    "Jeffrey has completed 4 internships: (1) Zoho Corporation as Software Developer / Marketplace Intern building CRM, Desk & Bigin extensions, (2) Digisailor as Full Stack Dev (Next.js/Prisma), (3) AdroIT Technologies as Data Analysis Intern (IBM Cognos), and (4) Infosys Springboard as Web Developer Intern.",
  zoho:
    "At Zoho Corporation, Jeffrey engineered marketplace extensions using ZET (Zoho Extension Toolkit), integrated REST APIs with OAuth 2.0, and delivered an AI Customer Support Assistant for automated ticket triage across Zoho Desk, CRM, and Cliq.",
  awards:
    "Jeffrey won 🥇 1st Place at the VISAI 2026 Hackathon (Vel Tech Chennai) with his AI-Powered Email Triage System! He was also named 'Buddy Professional of the Year (2025–26)' at SCAD College of Engineering & Technology.",
  projects:
    "Top projects include: (1) AI Email Triage System (VISAI 1st Place), (2) CelebrationAI (Gemini 2.5 Flash with 120 automated tests), (3) Amazon Market Gap Detector (RapidAPI + ML), (4) SkillForge (Microsoft Agents League), and (5) PathFinder (A* & Dijkstra route visualizer).",
  skills:
    "Jeffrey's core stack covers TypeScript, JavaScript, Python, Next.js, React, Node.js, FastAPI, PostgreSQL, Prisma, Tailwind CSS, Google Gemini, and Groq LLaMA 3.3.",
  contact:
    "You can reach Jeffrey via email at ryanrajesh0@gmail.com, on LinkedIn at linkedin.com/in/jeffreyryan05, or check his code on GitHub at github.com/Jeffreyryan2005.",
};

const suggestedPrompts = [
  "Tell me about the Zoho internship",
  "What won 1st Place at VISAI?",
  "What is your core tech stack?",
  "How can I contact Jeffrey?",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      sender: "bot",
      text: "Hi! I'm Jeffrey's Portfolio Assistant. Ask me about his internships at Zoho, hackathon wins, featured projects, or technical skills!",
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const generateAnswer = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes("zoho") || q.includes("crm") || q.includes("desk") || q.includes("zet")) {
      return defaultResponses.zoho;
    }
    if (
      q.includes("award") ||
      q.includes("visai") ||
      q.includes("hackathon") ||
      q.includes("win") ||
      q.includes("1st") ||
      q.includes("vel tech")
    ) {
      return defaultResponses.awards;
    }
    if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("digisailor") || q.includes("infosys")) {
      return defaultResponses.experience;
    }
    if (q.includes("project") || q.includes("triage") || q.includes("skillforge") || q.includes("celebration") || q.includes("pathfinder")) {
      return defaultResponses.projects;
    }
    if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("language") || q.includes("framework")) {
      return defaultResponses.skills;
    }
    if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach") || q.includes("linkedin") || q.includes("phone")) {
      return defaultResponses.contact;
    }
    return `Jeffrey is a Software Developer & AI Builder with 4 internships (Zoho, Digisailor, AdroIT, Infosys), an award-winning hackathon record (1st Place VISAI '26), and 8+ industry certifications (NPTEL, AWS, Meta). Feel free to ask specifically about his internships, projects, or how to contact him!`;
  };

  const handleSend = (textToSend?: string) => {
    const prompt = (textToSend || input).trim();
    if (!prompt) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: prompt,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: generateAnswer(prompt),
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle interactive portfolio assistant"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#6C63FF] to-[#9B63FF] text-[#0C0C14] font-semibold shadow-2xl shadow-[#6C63FF]/30 border border-[#6C63FF]/40 cursor-pointer"
      >
        <div className="relative w-3 h-3">
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
          <span className="relative block w-3 h-3 rounded-full bg-emerald-300" />
        </div>
        <span className="text-xs font-mono uppercase tracking-wider text-[#0C0C14] font-bold">
          {isOpen ? "Close Chat" : "Ask Ryan AI"}
        </span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          )}
        </svg>
      </motion.button>

      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed bottom-22 right-4 sm:right-6 z-50 w-[92vw] sm:w-[400px] h-[520px] max-h-[80vh] flex flex-col rounded-2xl bg-[#0C0C14]/95 backdrop-blur-2xl border border-[rgba(139,137,166,0.25)] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#161624] border-b border-[rgba(139,137,166,0.15)]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6C63FF] to-[#FF6B6B] flex items-center justify-center font-bold text-xs text-white">
                  JR
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#E8E6F0] leading-none">Ryan Assistant</h4>
                  <span className="text-[11px] font-mono text-emerald-400">● Live Portfolio Intelligence</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#8B89A6] hover:text-[#E8E6F0] p-1 rounded-md transition-colors"
                aria-label="Close chat"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl ${
                      m.sender === "user"
                        ? "bg-[#6C63FF] text-[#0C0C14] font-medium rounded-tr-xs"
                        : "bg-[#161624] text-[#E8E6F0] border border-[rgba(139,137,166,0.15)] rounded-tl-xs"
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] text-[#8B89A6]/60 font-mono mt-1 px-1">
                    {m.timestamp}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#161624] text-[#8B89A6] w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] animate-pulse" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] animate-pulse [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6C63FF] animate-pulse [animation-delay:0.4s]" />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions */}
            <div className="px-3 py-2 bg-[#10101c] border-t border-[rgba(139,137,166,0.1)] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {suggestedPrompts.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(s)}
                  className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#161624] text-[#8B89A6] hover:text-[#E8E6F0] hover:border-[#6C63FF] border border-[rgba(139,137,166,0.15)] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-[#161624] border-t border-[rgba(139,137,166,0.15)] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Zoho, awards, stack..."
                className="flex-1 bg-[#0C0C14] border border-[rgba(139,137,166,0.2)] rounded-full px-3.5 py-2 text-xs text-[#E8E6F0] focus:outline-none focus:border-[#6C63FF] placeholder-[#8B89A6]/60"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2 rounded-full bg-[#6C63FF] text-[#0C0C14] hover:bg-[#5B53EE] disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
                aria-label="Send message"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
