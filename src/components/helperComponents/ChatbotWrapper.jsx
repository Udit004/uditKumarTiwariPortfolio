"use client";

import React, { Component, useState } from "react";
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

  if (!shouldLoad) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end select-none">
        <button
          type="button"
          aria-label="Open AI Assistant chat with Marcos"
          onPointerEnter={() => triggerLoad(false)}
          onFocus={() => triggerLoad(false)}
          onClick={() => triggerLoad(true)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-xl shadow-purple-900/40 border border-white/20 hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
          </span>
          <Bot className="w-5 h-5" />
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
