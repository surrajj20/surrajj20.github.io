"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

/** Reading-progress hairline and the back-to-top button. */
export default function ScrollControls() {
  const barRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      barRef.current.style.transform = `scaleX(${max > 0 ? scrollTop / max : 0})`;
      setShowTop(scrollTop > 480);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress no-print" aria-hidden="true">
        <div className="scroll-progress-bar" ref={barRef} />
      </div>
      <button
        type="button"
        className={`back-to-top no-print ripple${showTop ? " is-visible" : ""}`}
        aria-label="Back to top"
        inert={!showTop}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <FaArrowUp aria-hidden="true" />
      </button>
    </>
  );
}
