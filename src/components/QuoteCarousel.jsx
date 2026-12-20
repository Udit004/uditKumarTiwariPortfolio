"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const quotes = [
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    author: "Cory House",
  },
  {
    text: "First, solve the problem. Then, write the code.",
    author: "John Johnson",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
  {
    text: "Talk is cheap. Show me the code.",
    author: "Linus Torvalds",
  },
  {
    text: "Experience is the name everyone gives to their mistakes.",
    author: "Oscar Wilde",
  },
  {
    text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    author: "Martin Fowler",
  },
  {
    text: "The best error message is the one that never shows up.",
    author: "Thomas Fuchs",
  },
  {
    text: "Programming isn't about what you know; it's about what you can figure out.",
    author: "Chris Pine",
  },
];

const QuoteCarousel = () => {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextQuote = useCallback(() => {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  }, []);

  const prevQuote = useCallback(() => {
    setQuoteIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextQuote, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextQuote]);

  const current = quotes[quoteIndex];

  return (
    <div className="mt-16 md:mt-24 text-center">
      {/* Section Header */}
      <div className="mb-8 md:mb-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-[0.18em] mb-4">
          <Sparkles size={13} />
          Daily Inspiration
        </span>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
          Words That{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
            Drive Craft
          </span>
        </h3>
      </div>

      {/* Glass Quote Card */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="group relative max-w-4xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 sm:p-10 md:p-12 shadow-2xl shadow-black/40 overflow-hidden transition-colors duration-300 hover:border-purple-500/30"
      >
        {/* Ambient corner glows */}
        <div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-purple-600/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70" />

        {/* Subtle decorative quote marks */}
        <Quote
          size={44}
          className="pointer-events-none absolute top-6 left-6 text-purple-400/15 rotate-180 hidden sm:block"
        />
        <Quote
          size={44}
          className="pointer-events-none absolute bottom-14 right-6 text-cyan-400/15 hidden sm:block"
        />

        {/* Animated Quote Content */}
        <div className="relative z-10 min-h-[120px] sm:min-h-[130px] flex flex-col items-center justify-center px-2 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={quoteIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <p className="text-lg sm:text-xl md:text-2xl font-medium text-gray-100 leading-relaxed max-w-2xl">
                &ldquo;{current.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <span className="h-px w-6 bg-gradient-to-r from-transparent to-purple-400/70" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-purple-300">
                  {current.author}
                </span>
                <span className="h-px w-6 bg-gradient-to-l from-transparent to-cyan-400/70" />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls + Dots */}
        <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={prevQuote}
            aria-label="Previous quote"
            className="p-2 rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 hover:text-white hover:border-purple-500/40 hover:bg-white/[0.08] transition cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex items-center gap-2">
            {quotes.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuoteIndex(idx)}
                aria-label={`Go to quote ${idx + 1}`}
                className={`h-1.5 w-6 rounded-full origin-center transition-transform transition-colors duration-300 cursor-pointer ${
                  idx === quoteIndex
                    ? "scale-x-100 bg-gradient-to-r from-purple-400 to-cyan-400"
                    : "scale-x-25 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextQuote}
            aria-label="Next quote"
            className="p-2 rounded-xl border border-white/10 bg-white/[0.03] text-gray-400 hover:text-white hover:border-purple-500/40 hover:bg-white/[0.08] transition cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Bottom 5s Progress Bar */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/5">
          {!isPaused && (
            <motion.div
              key={quoteIndex}
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 5, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default QuoteCarousel;
