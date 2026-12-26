"use client";

import { useEffect, useState } from "react";
import { FaTerminal } from "react-icons/fa6";

const SEQUENCE =
  "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a".split(" ");
const VISIBLE_MS = 3600;

export default function KonamiToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let recent = [];
    const onKeyDown = ({ key }) => {
      recent = [...recent, key.length === 1 ? key.toLowerCase() : key].slice(-SEQUENCE.length);
      if (recent.join() === SEQUENCE.join()) setVisible(true);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <div className={`toast card${visible ? " is-visible" : ""}`} role="status">
      {visible && (
        <>
          <FaTerminal aria-hidden="true" />
          <span>Konami code unlocked!</span>
        </>
      )}
    </div>
  );
}
