"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Ciao! Sono l'assistente AI di WesternItalia. Chiedimi tutto su discipline western, regolamenti, pedigree e il mondo dei Quarter Horse in Italia.",
};

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("wi-chat-session-id");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("wi-chat-session-id", id);
  }
  return id;
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [showPulse, setShowPulse] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Stop pulse animation after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowPulse(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const sendMessage = useCallback(async () => {
    const trimmed = input.trim();
    if (!trimmed || isStreaming) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsStreaming(true);

    const assistantId = `assistant-${Date.now()}`;
    const assistantMessage: Message = {
      id: assistantId,
      role: "assistant",
      content: "",
    };

    setMessages((prev) => [...prev, assistantMessage]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          sessionId: getSessionId(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Errore ${response.status}`);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("Stream non disponibile");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: accumulated } : m
          )
        );
      }
    } catch (error) {
      const errorText =
        error instanceof Error ? error.message : "Errore sconosciuto";
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content: `Mi dispiace, si è verificato un errore: ${errorText}. Riprova tra poco.`,
              }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }, [input, isStreaming, messages]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Chat Panel */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 flex flex-col
            w-[calc(100vw-1.5rem*2)] sm:w-[380px] h-[520px]
            bg-card border border-border rounded-2xl shadow-2xl
            animate-fade-in overflow-hidden"
          role="dialog"
          aria-label="Chat assistente"
        >
          {/* Header Bar */}
          <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-brand-terra to-brand-denim rounded-t-2xl">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                Assistente Western
              </p>
              <p className="text-[11px] text-white/70">
                {isStreaming ? "Sta scrivendo..." : "Online"}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center w-8 h-8 rounded-full text-white/80 hover:bg-white/20 transition-colors"
              aria-label="Chiudi chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-end gap-2 ${
                  message.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full ${
                    message.role === "user"
                      ? "bg-brand-terra/10 dark:bg-brand-terra-light/10"
                      : "bg-muted"
                  }`}
                >
                  {message.role === "user" ? (
                    <User className="w-3.5 h-3.5 text-brand-terra dark:text-brand-terra-light" />
                  ) : (
                    <Bot className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[75%] px-3.5 py-2.5 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-brand-terra text-white rounded-2xl rounded-br-sm"
                      : "bg-muted text-foreground rounded-2xl rounded-bl-sm"
                  }`}
                >
                  {message.content || (
                    <TypingIndicator />
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-border px-3 py-3">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Scrivi un messaggio..."
                disabled={isStreaming}
                className="flex-1 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-terra focus:outline-none focus:ring-1 focus:ring-brand-terra dark:focus:border-brand-terra-light dark:focus:ring-brand-terra-light transition-colors disabled:opacity-50"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isStreaming}
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-terra text-white transition-colors hover:bg-brand-terra-dark disabled:opacity-40 disabled:cursor-not-allowed dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light"
                aria-label="Invia messaggio"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAB Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-brand-terra text-white shadow-lg transition-all duration-300 hover:bg-brand-terra-dark hover:scale-105 hover:shadow-xl dark:bg-brand-terra-light dark:text-brand-denim dark:hover:bg-brand-gold-light ${
          showPulse && !isOpen ? "animate-pulse-ring" : ""
        } ${isOpen ? "rotate-90 scale-90 opacity-80" : ""}`}
        aria-label={isOpen ? "Chiudi chat" : "Apri chat assistente"}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </button>

      {/* Pulse animation keyframes */}
      <style jsx>{`
        @keyframes pulseRing {
          0% {
            box-shadow: 0 0 0 0 rgba(160, 82, 45, 0.5);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(160, 82, 45, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(160, 82, 45, 0);
          }
        }
        .animate-pulse-ring {
          animation: pulseRing 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}

/** Three bouncing dots for the typing / streaming indicator */
function TypingIndicator() {
  return (
    <span className="inline-flex items-center gap-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-muted-foreground/60"
          style={{
            animation: "bounce 1.4s infinite ease-in-out both",
            animationDelay: `${i * 0.16}s`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0.6);
            opacity: 0.4;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </span>
  );
}
