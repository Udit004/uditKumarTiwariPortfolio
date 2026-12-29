"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useDragControls, useMotionValue } from "framer-motion";
import {
  X,
  Minus,
  Maximize2,
  Minimize2,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  AudioLines,
  Bot,
  Plus,
  Sparkles,
  Copy,
  Check,
} from "lucide-react";
import ChatMarkdown from "./ChatMarkdown";

const ChatWindow = ({
  isMinimized,
  setIsMinimized,
  setIsOpen,
  messages,
  messagesEndRef,
  isTyping,
  inputMessage,
  setInputMessage,
  handleSendMessage,
  quickQuestions,
  isListening,
  speechSupported,
  isSpeaking,
  toggleListening,
  isVoiceMode,
  voiceModeActive,
  toggleVoiceMode,
  currentTranscript,
  interimTranscript,
  voiceInputComplete,
  toggleSpeech,
  stopSpeaking,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPrompts, setShowPrompts] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [dragConstraints, setDragConstraints] = useState({
    top: -400,
    bottom: 12,
    left: -600,
    right: 12,
  });

  const windowRef = useRef(null);
  const dragControls = useDragControls();
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const updateDragConstraints = () => {
    if (typeof window === "undefined" || !windowRef.current) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const width = windowRef.current.offsetWidth || 400;
    const height = windowRef.current.offsetHeight || 520;
    const edgeOffset = vw >= 640 ? 24 : 16; // matches bottom-4/6 right-4/6
    const padding = 8;

    setDragConstraints({
      top: -Math.max(0, vh - height - edgeOffset - padding),
      bottom: Math.max(0, edgeOffset - padding),
      left: -Math.max(0, vw - width - edgeOffset - padding),
      right: Math.max(0, edgeOffset - padding),
    });
  };

  useEffect(() => {
    if (isFullscreen) {
      dragX.set(0);
      dragY.set(0);
      return;
    }
    updateDragConstraints();
    window.addEventListener("resize", updateDragConstraints);
    return () => window.removeEventListener("resize", updateDragConstraints);
  }, [isFullscreen, isMinimized, isVoiceMode, voiceModeActive, dragX, dragY]);

  const handleCopyMessage = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessageId(id);
      setTimeout(() => {
        setCopiedMessageId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  // Close prompts first on Escape, otherwise close chat
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        if (showPrompts) {
          setShowPrompts(false);
        } else {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPrompts, setIsOpen]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isTyping) return;
    setShowPrompts(false);
    handleSendMessage();
  };

  const handlePromptClick = (question) => {
    if (isTyping) return;
    setShowPrompts(false);
    handleSendMessage(question);
  };

  const toggleFullscreen = () => {
    if (isMinimized) setIsMinimized(false);
    setIsFullscreen((prev) => !prev);
  };

  const handleMinimize = () => {
    if (isFullscreen) setIsFullscreen(false);
    setIsMinimized((prev) => !prev);
  };

  const containerSizeClasses = isMinimized
    ? "bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[340px] h-auto"
    : isFullscreen
    ? "inset-3 sm:inset-6 lg:inset-y-8 lg:inset-x-auto lg:right-8 lg:w-[760px]"
    : "bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[520px] sm:h-[580px]";

  const shellClasses = `fixed z-50 rounded-2xl border border-white/15 bg-[#090516]/95 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.75),0_0_40px_rgba(168,85,247,0.12)] overflow-hidden flex flex-col ${containerSizeClasses}`;

  const renderHeader = () => (
    <div
      onPointerDown={(e) => {
        if (isFullscreen) return;
        if (e.target.closest("button")) return;
        updateDragConstraints();
        dragControls.start(e);
      }}
      className={`px-4 py-3 border-b border-white/10 bg-white/[0.025] flex items-center justify-between shrink-0 select-none ${
        isFullscreen ? "" : "cursor-grab active:cursor-grabbing"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg border border-purple-400/30 bg-purple-500/15 flex items-center justify-center text-purple-300">
          <Bot className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="flex items-center gap-2">
          <h3 className="font-heading text-white font-semibold text-sm tracking-tight">
            Marcos AI
          </h3>
          {/* <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
              isTyping
                ? "border-purple-400/35 bg-purple-500/15 text-purple-200"
                : "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isTyping ? "bg-purple-400 animate-pulse" : "bg-emerald-400"
              }`}
            />
            {isTyping ? "Streaming" : "Online"}
          </span> */}
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleMinimize}
          aria-label={isMinimized ? "Restore chat" : "Minimize chat"}
          title={isMinimized ? "Restore" : "Minimize"}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <Minus className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Maximize2 className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close chat"
          title="Close"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  // ── Voice Mode UI ──
  if (isVoiceMode && voiceModeActive && !isMinimized) {
    return (
      <motion.div
        ref={windowRef}
        key="voice-mode-ui"
        role="dialog"
        aria-label="Marcos AI Voice Assistant"
        className={shellClasses}
        style={{ x: dragX, y: dragY }}
        drag={!isFullscreen}
        dragListener={false}
        dragControls={dragControls}
        dragConstraints={dragConstraints}
        dragMomentum={false}
        dragElastic={0.08}
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        {renderHeader()}

        {/* Voice Stage */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center relative">
          <div className="relative mb-7">
            <motion.div
              className={`w-28 h-28 rounded-full flex items-center justify-center border ${
                isListening
                  ? "bg-rose-500/20 border-rose-400/50 text-rose-300"
                  : isSpeaking
                  ? "bg-purple-500/25 border-purple-400/50 text-purple-200"
                  : "bg-white/[0.06] border-white/15 text-gray-200"
              }`}
              animate={
                isListening || isSpeaking ? { scale: [1, 1.06, 1] } : { scale: 1 }
              }
              transition={{
                duration: 1.6,
                repeat: isListening || isSpeaking ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              {isListening ? (
                <Mic className="w-10 h-10" aria-hidden="true" />
              ) : isSpeaking ? (
                <Volume2 className="w-10 h-10" aria-hidden="true" />
              ) : (
                <Bot className="w-10 h-10" aria-hidden="true" />
              )}
            </motion.div>

            {isListening && (
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-full border border-rose-400/50"
                animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </div>

          <h4 className="font-heading text-lg font-semibold tracking-tight text-white mb-1">
            {isListening
              ? "I'm listening…"
              : isSpeaking
              ? "Speaking…"
              : "Voice mode active"}
          </h4>
          <p className="text-xs text-gray-400 max-w-[260px]">
            Speak naturally — I&apos;ll listen and reply automatically.
          </p>

          <AnimatePresence mode="wait">
            {(interimTranscript || currentTranscript || voiceInputComplete) && (
              <motion.div
                key="transcript"
                className="w-full max-w-md mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4 text-left"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <p className="text-[11px] font-medium uppercase tracking-wider text-purple-300/80 mb-1">
                  You said
                </p>
                <p className="text-sm text-gray-100 leading-relaxed">
                  {currentTranscript}
                  {interimTranscript && (
                    <span className="text-gray-400 italic">
                      {interimTranscript}
                    </span>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-7 flex items-center gap-3">
            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="ios-glass-btn px-4 py-2.5 rounded-xl text-xs font-medium text-rose-300 border-rose-400/30 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
              >
                <VolumeX className="w-4 h-4" aria-hidden="true" />
                Stop Speaking
              </button>
            )}
            <button
              type="button"
              onClick={toggleVoiceMode}
              className="ios-glass-btn px-4 py-2.5 rounded-xl text-xs font-medium text-gray-200 flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              Back to Text
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  // ── Standard Chat UI ──
  return (
    <motion.div
      ref={windowRef}
      key="chatbot-window"
      role="dialog"
      aria-label="Marcos AI Chat"
      className={shellClasses}
      style={{ x: dragX, y: dragY }}
      drag={!isFullscreen}
      dragListener={false}
      dragControls={dragControls}
      dragConstraints={dragConstraints}
      dragMomentum={false}
      dragElastic={0.08}
      initial={{ scale: 0.94, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.94, opacity: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      {renderHeader()}

      {!isMinimized && (
        <>
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-5 chat-scroll">
            {messages.map((message) => {
              const isUser = message.sender === "user";

              if (isUser) {
                return (
                  <div key={message.id} className="flex justify-end">
                    <div className="ml-auto max-w-[78%] sm:max-w-[68%]">
                      <div className="px-3.5 py-2.5 rounded-2xl rounded-br-sm border border-purple-400/35 bg-purple-500/15 text-[13.5px] font-sans text-white leading-relaxed break-words">
                        {message.text}
                      </div>
                      <p className="text-[10.5px] font-mono text-gray-500 tabular-nums text-right mt-1 px-1">
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                );
              }

              if (message.isStreaming && !message.text) {
                return null;
              }

              // AI response: full width, directly on the background (no border, no bubble)
              return (
                <div key={message.id} className="w-full group">
                  <ChatMarkdown
                    content={message.text}
                    isStreaming={Boolean(message.isStreaming)}
                  />
                  {!message.isStreaming && (
                    <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/[0.05]">
                      <span className="text-[10.5px] font-mono text-gray-500 tabular-nums">
                        {message.timestamp}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyMessage(message.id, message.text)
                          }
                          aria-label="Copy response"
                          title="Copy response"
                          className="p-1 rounded text-gray-500 hover:text-purple-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                        >
                          {copiedMessageId === message.id ? (
                            <Check
                              className="w-3.5 h-3.5 text-emerald-400"
                              aria-hidden="true"
                            />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSpeech(message.text)}
                          aria-label={
                            isSpeaking ? "Stop speaking" : "Read message aloud"
                          }
                          title={isSpeaking ? "Stop speaking" : "Read aloud"}
                          className="p-1 rounded text-gray-500 hover:text-purple-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                        >
                          {isSpeaking ? (
                            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && !messages.some((m) => m.isStreaming && m.text) && (
              <div className="w-full flex items-center gap-1.5 py-1" aria-live="polite">
                <span className="w-1.5 h-1.5 bg-purple-300 rounded-full animate-bounce" />
                <span
                  className="w-1.5 h-1.5 bg-purple-300 rounded-full animate-bounce"
                  style={{ animationDelay: "0.12s" }}
                />
                <span
                  className="w-1.5 h-1.5 bg-purple-300 rounded-full animate-bounce"
                  style={{ animationDelay: "0.24s" }}
                />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Footer: Suggestion Popover + Input Bar */}
          <div className="relative p-3 border-t border-white/10 bg-white/[0.02] shrink-0">
            {/* Suggested Prompts Popover (toggled by + button) */}
            <AnimatePresence>
              {showPrompts && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute bottom-full left-3 right-3 mb-2 rounded-xl border border-white/15 bg-[#0e0820]/95 backdrop-blur-xl p-2.5 shadow-2xl"
                >
                  <p className="text-[10.5px] font-mono font-medium uppercase tracking-wider text-purple-300/80 mb-2 px-1 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    Suggested Prompts
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickQuestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        disabled={isTyping}
                        onClick={() => handlePromptClick(question)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-gray-200 hover:text-white hover:border-purple-400/40 hover:bg-purple-500/15 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {isListening && (
              <div className="mb-2 flex items-center justify-center gap-2 text-rose-300 text-xs font-medium">
                <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-pulse" />
                Listening…
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="flex items-center gap-1.5">
              {/* Plus button: toggle suggestion prompts */}
              <button
                type="button"
                onClick={() => setShowPrompts((prev) => !prev)}
                aria-label="Toggle suggested prompts"
                aria-expanded={showPrompts}
                title="Suggested prompts"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
                  showPrompts
                    ? "bg-purple-500/20 border-purple-400/40 text-purple-200"
                    : "bg-white/[0.04] border-white/10 text-gray-300 hover:text-white hover:bg-white/10"
                }`}
              >
                <Plus
                  className={`w-4 h-4 transition-transform duration-200 ${
                    showPrompts ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Text Input */}
              <div className="flex-1 min-w-0">
                <label htmlFor="chat-message-input" className="sr-only">
                  Ask Marcos a question
                </label>
                <input
                  id="chat-message-input"
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask Marcos…"
                  disabled={isTyping}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-white placeholder-gray-400 transition-[border-color,box-shadow] duration-200 hover:border-white/20 focus-visible:border-purple-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 disabled:opacity-50"
                />
              </div>

              {/* Dictation button (left of Send) */}
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleListening}
                  disabled={isTyping}
                  aria-label={
                    isListening ? "Stop voice typing" : "Voice typing"
                  }
                  title={isListening ? "Stop voice typing" : "Voice typing"}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 disabled:opacity-50 ${
                    isListening
                      ? "bg-rose-500/20 border-rose-400/40 text-rose-300"
                      : "bg-white/[0.04] border-white/10 text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Mic className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              )}

              {/* Send button */}
              <button
                type="submit"
                disabled={!inputMessage.trim() || isTyping}
                aria-label="Send message"
                title="Send"
                className="ios-glass-btn-primary w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Voice chat button (right of Send) */}
              {speechSupported && (
                <button
                  type="button"
                  onClick={toggleVoiceMode}
                  aria-label="Start voice chat"
                  title="Voice chat"
                  className="w-9 h-9 rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 hover:text-white hover:border-purple-400/40 hover:bg-purple-500/15 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <AudioLines className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </form>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default ChatWindow;
