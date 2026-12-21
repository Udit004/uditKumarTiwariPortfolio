"use client";

import React, { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Bot } from "lucide-react";

class ChatbotErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Chatbot Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const AIPortfolioChatbot = dynamic(() => import("./AIPortfolioChatbot"), {
  ssr: false,
  loading: () => null,
});

const ChatbotWrapper = () => {
  const [shouldLoad, setShouldLoad] = useState(false);
  const [openOnLoad, setOpenOnLoad] = useState(false);

  const triggerLoad = (open = false) => {
    if (open) setOpenOnLoad(true);
    if (!shouldLoad) setShouldLoad(true);
  };

  // Load Marcos automatically after the full app settles (post-TTI) or on first interaction
  useEffect(() => {
    if (shouldLoad || typeof window === "undefined") return;

    let idleId = null;
    let delayTimer = null;

    const loadNow = () => {
      setShouldLoad(true);
    };

    const schedulePostLoad = () => {
      // Wait past the initial TBT/TTI window so 1.18 MB WASM + Lottie assets don't block startup
      delayTimer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") {
          idleId = window.requestIdleCallback(loadNow, { timeout: 2000 });
        } else {
          loadNow();
        }
      }, 5500);
    };

    const interactionEvents = ["pointerdown", "keydown", "scroll"];
    interactionEvents.forEach((evt) =>
      window.addEventListener(evt, loadNow, { once: true, passive: true })
    );

    if (document.readyState === "complete") {
      schedulePostLoad();
    } else {
      window.addEventListener("load", schedulePostLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedulePostLoad);
      interactionEvents.forEach((evt) =>
        window.removeEventListener(evt, loadNow)
      );
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (delayTimer !== null) {
        window.clearTimeout(delayTimer);
      }
    };
  }, [shouldLoad]);

  if (!shouldLoad) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end select-none">
        <div className="relative rounded-full p-[1.5px] shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(168,85,247,0.22)] transition-transform duration-200 hover:scale-105 active:scale-95">
          {/* Outer soft glow from the sweeping border */}
          <div className="pointer-events-none absolute inset-0 rounded-full overflow-hidden opacity-75 blur-sm">
            <div
              className="absolute left-1/2 top-1/2 h-[260%] w-[260%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 60deg, rgba(168,85,247,0.9) 85deg, rgba(34,211,238,0.95) 95deg, transparent 120deg, transparent 240deg, rgba(236,72,153,0.9) 265deg, rgba(168,85,247,0.95) 275deg, transparent 300deg, transparent 360deg)",
              }}
            />
          </div>

          {/* Crisp 1.5px sweeping border */}
          <div className="pointer-events-none absolute inset-0 rounded-full overflow-hidden bg-white/15">
            <div
              className="absolute left-1/2 top-1/2 h-[260%] w-[260%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 65deg, rgba(168,85,247,0.95) 88deg, rgba(34,211,238,1) 95deg, transparent 115deg, transparent 245deg, rgba(236,72,153,0.95) 268deg, rgba(168,85,247,1) 275deg, transparent 295deg, transparent 360deg)",
              }}
            />
          </div>

          <button
            type="button"
            aria-label="Open AI Assistant chat with Marcos"
            onPointerEnter={() => triggerLoad(false)}
            onFocus={() => triggerLoad(false)}
            onClick={() => triggerLoad(true)}
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-950/65 backdrop-blur-xl text-white/95 hover:text-white transition-colors duration-200 cursor-pointer"
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.16), inset 0 -1px 0 rgba(255,255,255,0.04)",
            }}
          >
            <Bot className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-semibold tracking-tight hidden sm:inline">
              Chat with Marcos
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <ChatbotErrorBoundary>
      <AIPortfolioChatbot initialOpen={openOnLoad} />
    </ChatbotErrorBoundary>
  );
};

export default ChatbotWrapper;
