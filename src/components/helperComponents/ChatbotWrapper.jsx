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
        <button
          type="button"
          aria-label="Open AI Assistant chat with Marcos"
          onPointerEnter={() => triggerLoad(false)}
          onFocus={() => triggerLoad(false)}
          onClick={() => triggerLoad(true)}
          className="ios-glass-btn flex items-center gap-2.5 px-4 py-2.5 rounded-full text-white/95 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
        >
          <Bot className="w-5 h-5 text-purple-300" aria-hidden="true" />
          <span className="text-xs font-semibold tracking-tight hidden sm:inline">
            Chat with Marcos
          </span>
        </button>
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
