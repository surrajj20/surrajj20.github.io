"use client";

import { useEffect } from "react";
import { repeatSection } from "@/lib/sections";

/** Marks [data-reveal] elements as they scroll into view, including ones rendered later. */
function observeReveals() {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.dataset.revealed = "";
        reveal.unobserve(target);
      }
    },
    { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
  );
  const scan = () =>
    document
      .querySelectorAll("[data-reveal]:not([data-revealed])")
      .forEach((el) => reveal.observe(el));
  const mutations = new MutationObserver(scan);
  scan();
  mutations.observe(document.body, { childList: true, subtree: true });
  return () => {
    reveal.disconnect();
    mutations.disconnect();
  };
}

function trackRipples() {
  const start = (event) => {
    const el = event.target.closest?.(".ripple");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--ripple-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--ripple-y", `${event.clientY - rect.top}px`);
    delete el.dataset.rippling;
    void el.offsetWidth; // restart the animation on rapid clicks
    el.dataset.rippling = "";
  };
  const end = (event) => {
    if (event.animationName === "ripple-out") delete event.target.dataset.rippling;
  };
  document.addEventListener("pointerdown", start);
  document.addEventListener("animationend", end);
  return () => {
    document.removeEventListener("pointerdown", start);
    document.removeEventListener("animationend", end);
  };
}

/** Tells [data-glow] and [data-tilt] elements where the mouse is; utilities.css does the rest. */
function trackPointer() {
  let current = null;
  const move = (event) => {
    if (event.pointerType !== "mouse") return;
    const el = event.target.closest?.("[data-glow]") ?? null;
    if (current && current !== el) {
      current.style.removeProperty("--tilt-x");
      current.style.removeProperty("--tilt-y");
    }
    current = el;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;
    el.style.setProperty("--glow-x", `${x}px`);
    el.style.setProperty("--glow-y", `${y}px`);
    el.style.setProperty("--tilt-x", x / width - 0.5);
    el.style.setProperty("--tilt-y", y / height - 0.5);
  };
  document.addEventListener("pointermove", move, { passive: true });
  return () => document.removeEventListener("pointermove", move);
}

function repeatSectionLinks() {
  const onClick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.("a[href*='#']");
    if (link) repeatSection(link.href);
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}

export default function SiteEffects() {
  useEffect(() => {
    const cleanups = [observeReveals(), trackRipples(), trackPointer(), repeatSectionLinks()];
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
