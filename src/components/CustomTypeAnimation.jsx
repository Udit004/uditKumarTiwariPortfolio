"use client";
import { useEffect, useState } from "react";

const TEXTS = [
  "Full Stack Developer",
  "Frontend Specialist",
  "AI Application Developer",
  "Backend Developer",
];

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/&+";

function SplitFlapChar({ targetChar, charIndex, cycleKey, reducedMotion }) {
  const [displayChar, setDisplayChar] = useState(
    reducedMotion ? targetChar : FLAP_CHARS[charIndex % FLAP_CHARS.length]
  );
  const [settled, setSettled] = useState(reducedMotion);
  const [flipTick, setFlipTick] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayChar(targetChar);
      setSettled(true);
      return;
    }

    setSettled(false);
    const totalFlips = 5 + (charIndex % 5) + Math.floor(charIndex * 0.6);
    let step = 0;
    const startDelay = charIndex * 28;

    let intervalId;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        step += 1;
        setFlipTick((t) => t + 1);

        if (step >= totalFlips) {
          setDisplayChar(targetChar);
          setSettled(true);
          window.clearInterval(intervalId);
        } else {
          const randChar =
            FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
          setDisplayChar(randChar);
        }
      }, 45);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [targetChar, charIndex, cycleKey, reducedMotion]);

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 w-[0.75rem] h-[1.25rem] sm:w-[1.15rem] sm:h-[1.8rem] md:w-[1.25rem] md:h-[1.95rem] xl:w-[1.35rem] xl:h-[2.1rem] rounded-[3px] sm:rounded-[5px] border font-mono text-[9px] sm:text-xs md:text-sm font-bold uppercase select-none overflow-hidden transition-colors duration-200 ${
        settled
          ? "bg-[#0d071e] border-purple-400/30 text-purple-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_rgba(0,0,0,0.45)]"
          : "bg-[#150c2e] border-purple-400/50 text-purple-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_10px_rgba(168,85,247,0.2)]"
      }`}
    >
      {/* Split-flap horizontal mechanical seam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-black/70 shadow-[0_1px_0_rgba(255,255,255,0.08)] z-10"
      />
      {/* Subtle top-half highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.06] to-transparent"
      />
      <span
        key={flipTick}
        className="relative z-0 leading-none animate-[flap-tick_90ms_ease-out] motion-reduce:animate-none"
      >
        {displayChar}
      </span>
    </span>
  );
}

export default function CustomTypeAnimation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);

    if (mq.matches) {
      return () => mq.removeEventListener("change", onChange);
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TEXTS.length);
    }, 4200);

    return () => {
      window.clearInterval(timer);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const currentText = TEXTS[currentIndex];
  const words = currentText.split(" ");
  let runningIndex = 0;

  return (
    <div className="h-[36px] sm:h-[44px] md:h-[48px] flex items-center mb-6">
      <span className="sr-only">{currentText}</span>
      <div
        aria-hidden="true"
        className="inline-flex flex-nowrap items-center gap-x-1.5 sm:gap-x-2 md:gap-x-2.5 whitespace-nowrap"
      >
        {words.map((word, wordIdx) => {
          const wordStart = runningIndex;
          runningIndex += word.length + 1;
          return (
            <span
              key={`${currentIndex}-${wordIdx}`}
              className="inline-flex flex-nowrap items-center gap-[1.5px] sm:gap-[2px]"
            >
              {word.split("").map((char, charOffset) => (
                <SplitFlapChar
                  key={`${wordIdx}-${charOffset}`}
                  targetChar={char}
                  charIndex={wordStart + charOffset}
                  cycleKey={currentIndex}
                  reducedMotion={reducedMotion}
                />
              ))}
            </span>
          );
        })}
      </div>
    </div>
  );
}
