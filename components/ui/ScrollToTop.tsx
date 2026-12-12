"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const target = document.getElementById("about-me") ?? document.body;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={[
        "fixed bottom-8 inset-x-0 z-50 flex justify-center pointer-events-none",
        "transition-all duration-500 ease-out-expo",
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
      ].join(" ")}
    >
      <button
        onClick={handleClick}
        aria-label="Go to top"
        className={[
          "pointer-events-auto group flex items-center gap-2.5 px-5 py-2.5 rounded-full",
          "border border-line-strong bg-surface/90 backdrop-blur-xl",
          "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.04)_inset]",
          "text-sm font-medium text-muted",
          "transition-all duration-300 ease-out",
          "hover:border-signal/60 hover:bg-raised hover:text-fg",
          "hover:shadow-[0_8px_32px_-8px_rgb(var(--signal)/0.3),0_0_0_1px_rgba(255,255,255,0.06)_inset]",
          "active:scale-95",
        ].join(" ")}
      >
        <span
          className="flex h-5 w-5 items-center justify-center rounded-full border border-line-strong bg-raised
                     transition-all duration-300 group-hover:border-signal/50 group-hover:bg-signal/10 group-hover:text-signal"
        >
          <FiArrowUp aria-hidden className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </span>
        <span>Back to top</span>
      </button>
    </div>
  );
}
