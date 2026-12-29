"use client"
import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { io } from "socket.io-client";
import Marcos from "./Marcos";

// Import components
import ChatWindow from "./ChatWindow";
import VoiceModeManager from "../../hooks/VoiceModeManager";
import SpeechManager from "../../hooks/SpeechManager";
import { ragService } from "../../services/ragService";
import { API_BASE_URL, generateAIResponse } from "../../services/geminiService";

const AIPortfolioChatbot = ({ initialOpen = false }) => {
  // Main state management
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Udit's AI assistant. I can help you learn about his skills, projects, and experience, or we can have a general conversation. What would you like to know? 😊",
      sender: "ai",
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Voice-related states
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);

  // Voice mode states
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [voiceModeActive, setVoiceModeActive] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [interimTranscript, setInterimTranscript] = useState("");
  const [voiceInputComplete, setVoiceInputComplete] = useState(false);

  // RAG-related state
  const [ragStatus, setRagStatus] = useState({
    isReady: false,
    documentCount: 0,
    vectorDBInitialized: false,
  });

  // Refs
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const currentUtteranceRef = useRef(null);
  const voiceModeTimeoutRef = useRef(null);
  const isProcessingVoiceRef = useRef(false);
  const socketRef = useRef(null);
  const activeRequestRef = useRef(null);
  const isStreamingRef = useRef(false);
  const speechEnabledRef = useRef(speechEnabled);
  const isVoiceModeRef = useRef(isVoiceMode);
  const speechManagerRef = useRef(null);

  // Custom hooks for voice functionality
  const voiceModeManager = VoiceModeManager({
    isVoiceMode,
    setIsVoiceMode,
    voiceModeActive,
    setVoiceModeActive,
    setCurrentTranscript,
    setInterimTranscript,
    setVoiceInputComplete,
    setSpeechEnabled,
    isListening,
    setIsListening,
    isSpeaking,
    speechSupported,
    recognitionRef,
    voiceModeTimeoutRef,
    isProcessingVoiceRef,
    isTyping,
  });

  const speechManager = SpeechManager({
    isSpeaking,
    setIsSpeaking,
    currentUtteranceRef,
    isVoiceMode,
    voiceModeActive,
    setCurrentTranscript,
    setVoiceInputComplete,
    isProcessingVoiceRef,
    startVoiceModeListening: voiceModeManager.startVoiceModeListening,
  });

  speechEnabledRef.current = speechEnabled;
  isVoiceModeRef.current = isVoiceMode;
  speechManagerRef.current = speechManager;

  // Initialize speech recognition
  useEffect(() => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      setSpeechSupported(true);
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";

      // In AIPortfolioChatbot.jsx - Update the speech recognition onresult handler:

      recognitionRef.current.onresult = (event) => {
        let interim = "";
        let final = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += transcript;
          } else {
            interim += transcript;
          }
        }

        if (isVoiceMode) {
          setInterimTranscript(interim);
          if (final) {
            setCurrentTranscript(final);
            setInterimTranscript("");
            setVoiceInputComplete(true);
            setIsListening(false);

            // Auto-send in voice mode with minimal delay for faster interaction
            if (!isProcessingVoiceRef.current) {
              isProcessingVoiceRef.current = true;
              setTimeout(() => {
                handleSendMessage(final);
              }, 50); // Reduced from 100ms to 50ms
            }
          }
        } else {
          // Regular mode - use final result only
          if (final) {
            setInputMessage(final);
            setIsListening(false);
          }
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);

        // Restart listening in voice mode if there's an error
        if (isVoiceMode && voiceModeActive && !isSpeaking) {
          setTimeout(() => {
            voiceModeManager.startVoiceModeListening();
          }, 1000);
        }
      };

      // Enhanced onend to handle voice mode continuation
      recognitionRef.current.onend = () => {
        setIsListening(false);
        setInterimTranscript("");

        // Continue listening in voice mode if not processing
        if (
          isVoiceMode &&
          voiceModeActive &&
          !isSpeaking &&
          !isProcessingVoiceRef.current
        ) {
          setTimeout(() => {
            voiceModeManager.startVoiceModeListening();
          }, 500);
        }
      };
    }
  }, [isVoiceMode, voiceModeActive, isSpeaking]);

  // Initialize RAG service
  useEffect(() => {
    const initializeRAG = async () => {
      try {
        await ragService.initialize();
        const status = await ragService.getStatus();
        setRagStatus(status);
      } catch (error) {
        // RAG service handles fallback internally
      }
    };

    initializeRAG();
  }, []);

  const fallbackToRest = useCallback(async (messageText, requestId) => {
    try {
      const responseText = await generateAIResponse(messageText);

      setMessages((prev) =>
        prev.map((msg) =>
          msg.requestId === requestId
            ? { ...msg, text: responseText, isStreaming: false }
            : msg
        )
      );
      setIsTyping(false);
      isStreamingRef.current = false;
      if (activeRequestRef.current?.requestId === requestId) {
        activeRequestRef.current = null;
      }

      if (responseText && (speechEnabledRef.current || isVoiceModeRef.current)) {
        speechManagerRef.current?.speakText(responseText);
      }
    } catch (error) {
      console.error("Error generating fallback response:", error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.requestId === requestId
            ? {
                ...msg,
                text: "I'm having trouble processing that right now. Could you try rephrasing your question?",
                isStreaming: false,
              }
            : msg
        )
      );
      setIsTyping(false);
      isStreamingRef.current = false;
      if (activeRequestRef.current?.requestId === requestId) {
        activeRequestRef.current = null;
      }
    }
  }, []);

  // Initialize Socket.IO connection for real-time streaming
  useEffect(() => {
    const socket = io(API_BASE_URL, {
      withCredentials: true,
      transports: ["websocket", "polling"],
    });
    socketRef.current = socket;

    const handleConnectError = () => {
      const active = activeRequestRef.current;
      if (active && !active.settled && !active.hasReceivedChunk) {
        active.settled = true;
        fallbackToRest(active.message, active.requestId);
      }
    };

    const handleDisconnect = () => {
      const active = activeRequestRef.current;
      if (!active || active.settled) return;

      active.settled = true;
      if (!active.hasReceivedChunk) {
        fallbackToRest(active.message, active.requestId);
      } else {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.requestId === active.requestId
              ? { ...msg, isStreaming: false }
              : msg
          )
        );
        setIsTyping(false);
        isStreamingRef.current = false;
        activeRequestRef.current = null;
      }
    };

    const handleChatStart = ({ requestId } = {}) => {
      if (!requestId) return;
      setIsTyping(true);
      isStreamingRef.current = true;
      setMessages((prev) =>
        prev.map((msg) =>
          msg.requestId === requestId ? { ...msg, isStreaming: true } : msg
        )
      );
    };

    const handleChatChunk = ({ requestId, chunk } = {}) => {
      if (!requestId || typeof chunk !== "string") return;
      if (activeRequestRef.current?.requestId === requestId) {
        activeRequestRef.current.hasReceivedChunk = true;
      }
      setMessages((prev) =>
        prev.map((msg) =>
          msg.requestId === requestId
            ? { ...msg, text: `${msg.text}${chunk}`, isStreaming: true }
            : msg
        )
      );
    };

    const handleChatDone = ({ requestId, response } = {}) => {
      if (!requestId) return;
      if (activeRequestRef.current?.requestId === requestId) {
        activeRequestRef.current.settled = true;
        activeRequestRef.current = null;
      }

      let finalText = typeof response === "string" ? response : "";
      setMessages((prev) =>
        prev.map((msg) => {
          if (msg.requestId !== requestId) return msg;
          const resolvedText = finalText || msg.text;
          finalText = resolvedText;
          return { ...msg, text: resolvedText, isStreaming: false };
        })
      );
      setIsTyping(false);
      isStreamingRef.current = false;

      if (finalText && (speechEnabledRef.current || isVoiceModeRef.current)) {
        speechManagerRef.current?.speakText(finalText);
      }
    };

    const handleChatError = ({ requestId, error, response } = {}) => {
      if (!requestId) return;
      if (activeRequestRef.current?.requestId === requestId) {
        activeRequestRef.current.settled = true;
        activeRequestRef.current = null;
      }

      const errorText =
        response ||
        error ||
        "I'm having trouble processing that right now. Could you try rephrasing your question?";

      setMessages((prev) =>
        prev.map((msg) =>
          msg.requestId === requestId
            ? { ...msg, text: errorText, isStreaming: false }
            : msg
        )
      );
      setIsTyping(false);
      isStreamingRef.current = false;
    };

    socket.on("connect_error", handleConnectError);
    socket.on("disconnect", handleDisconnect);
    socket.on("chat:start", handleChatStart);
    socket.on("chat:chunk", handleChatChunk);
    socket.on("chat:done", handleChatDone);
    socket.on("chat:error", handleChatError);

    return () => {
      socket.off("connect_error", handleConnectError);
      socket.off("disconnect", handleDisconnect);
      socket.off("chat:start", handleChatStart);
      socket.off("chat:chunk", handleChatChunk);
      socket.off("chat:done", handleChatDone);
      socket.off("chat:error", handleChatError);
      socket.disconnect();
      if (socketRef.current === socket) {
        socketRef.current = null;
      }
    };
  }, [fallbackToRest]);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: isStreamingRef.current ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (messageText = null) => {
    if (isTyping || isStreamingRef.current) return;

    const rawText = messageText ?? inputMessage;
    const textToSend = rawText.trim();
    if (!textToSend) return;

    const requestId =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMessage = {
      id: Date.now(),
      text: textToSend,
      sender: "user",
      timestamp,
    };

    const aiPlaceholder = {
      id: requestId,
      requestId,
      text: "",
      sender: "ai",
      timestamp,
      isStreaming: true,
    };

    setMessages((prev) => [...prev, userMessage, aiPlaceholder]);
    if (!messageText) setInputMessage("");
    setIsTyping(true);
    isStreamingRef.current = true;
    activeRequestRef.current = {
      requestId,
      message: textToSend,
      hasReceivedChunk: false,
      settled: false,
    };

    const socket = socketRef.current;
    if (socket && socket.connected) {
      socket.emit("chat:message", { message: textToSend, requestId });
      return;
    }

    // Automatic REST fallback when socket is disconnected or unavailable
    activeRequestRef.current.settled = true;
    await fallbackToRest(textToSend, requestId);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startListening = () => {
    if (recognitionRef.current && speechSupported) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Focused portfolio prompts that send immediately on click
  const quickQuestions = [
    "Skills & Tech Stack",
    "Featured Projects",
    "Work Experience",
    "How to Contact Udit",
  ];

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (voiceModeTimeoutRef.current) {
        clearTimeout(voiceModeTimeoutRef.current);
      }
      if (isSpeaking) {
        speechManager.stopSpeaking();
      }
      if (isListening) {
        stopListening();
      }
    };
  }, []);

  return (
    <>
      {/* Floating Mascot (Marcos) Button */}
      <AnimatePresence>
        {!isOpen && (
          <Marcos
            key="marcos-trigger"
            onClick={() => setIsOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Chat Window Component */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <ChatWindow
            isMinimized={isMinimized}
            setIsMinimized={setIsMinimized}
            setIsOpen={setIsOpen}
            messages={messages}
            messagesEndRef={messagesEndRef}
            isTyping={isTyping}
            inputMessage={inputMessage}
            setInputMessage={setInputMessage}
            handleSendMessage={handleSendMessage}
            handleKeyPress={handleKeyPress}
            quickQuestions={quickQuestions}
            // Voice related props
            isListening={isListening}
            speechSupported={speechSupported}
            isSpeaking={isSpeaking}
            speechEnabled={speechEnabled}
            setSpeechEnabled={setSpeechEnabled}
            toggleListening={toggleListening}
            // Voice mode props
            isVoiceMode={isVoiceMode}
            voiceModeActive={voiceModeActive}
            toggleVoiceMode={voiceModeManager.toggleVoiceMode}
            currentTranscript={currentTranscript}
            interimTranscript={interimTranscript}
            voiceInputComplete={voiceInputComplete}
            // Speech functions
            toggleSpeech={speechManager.toggleSpeech}
            stopSpeaking={speechManager.stopSpeaking}
          />
        )}
      </AnimatePresence>

      {/* Scoped Chat Scrollbar Styles */}
      <style>{`
        .chat-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(168, 85, 247, 0.35) transparent;
        }
        .chat-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .chat-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(168, 85, 247, 0.35);
          border-radius: 9999px;
        }
        .chat-scroll::-webkit-scrollbar-thumb:hover {
          background-color: rgba(168, 85, 247, 0.6);
        }
      `}</style>
    </>
  );
};

export default AIPortfolioChatbot;
