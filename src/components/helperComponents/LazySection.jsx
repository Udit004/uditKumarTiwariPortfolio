"use client";

import { useEffect, useRef, useState } from "react";

export default function LazySection({
  id,
  minHeight = "600px",
  children,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (isVisible) return;

    const reveal = () => {
      setIsVisible(true);
      requestAnimationFrame(() => {
        window.dispatchEvent(new CustomEvent("portfolio:section-mounted"));
      });
    };

    // Reveal immediately if URL hash targets a section or user clicks a nav link
    if (window.location.hash) {
      reveal();
      return;
    }

    window.addEventListener("portfolio:reveal-all", reveal, { once: true });
    window.addEventListener("hashchange", reveal, { once: true });

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio:reveal-all", reveal);
      window.removeEventListener("hashchange", reveal);
    };
  }, [isVisible]);

  if (isVisible) {
    return children;
  }

  return <div ref={ref} id={id} style={{ minHeight }} aria-hidden="true" />;
}
