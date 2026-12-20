"use client";
import { useEffect, useState } from "react";

const texts = [
  "Full Stack Developer",
  "Frontend Specialist",
  "AI Application Developer",
  "Backend Developer",
];

export default function CustomTypeAnimation() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="h-[40px] sm:h-[48px] md:h-[56px] flex items-center mb-6">
      <div
        key={currentIndex}
        className="text-xl sm:text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 whitespace-nowrap animate-[type-reveal_3.8s_ease-in-out_forwards] motion-reduce:animate-none"
      >
        {texts[currentIndex]}
      </div>
    </div>
  );
}
