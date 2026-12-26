"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  FaAndroid,
  FaCode,
  FaFileArrowDown,
  FaHashtag,
  FaMagnifyingGlass,
  FaTerminal,
  FaXmark,
} from "react-icons/fa6";
import { navLinks, socialLinks } from "@/data/links";
import { RESUME_URL } from "@/data/profile";
import { repeatSection } from "@/lib/sections";

const DIALOG_ID = "command-palette";

const COMMANDS = [
  ...navLinks.map((link) => ({
    label: link.label,
    href: `/#${link.id}`,
    meta: "Section",
    icon: FaHashtag,
  })),
  { label: "Web Development Projects", href: "/projects", meta: "Page", icon: FaCode },
  { label: "Android Projects", href: "/android", meta: "Page", icon: FaAndroid },
  {
    label: "Competitive Programming",
    href: "/competitive-programming",
    meta: "Page",
    icon: FaTerminal,
  },
  ...socialLinks.map((link) => ({
    label: `Open ${link.label}`,
    href: link.href,
    meta: "External link",
    icon: link.icon,
    external: true,
  })),
  {
    label: "Download Resume",
    href: RESUME_URL,
    meta: "Action",
    icon: FaFileArrowDown,
    external: true,
  },
];

// The native <dialog> provides the focus trap, Escape handling and focus restore.
export function openCommandPalette() {
  const dialog = document.getElementById(DIALOG_ID);
  if (dialog && !dialog.open) dialog.showModal();
}

export default function CommandPalette() {
  const router = useRouter();
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const needle = query.trim().toLowerCase();
  const matches = COMMANDS.filter((c) => `${c.label} ${c.meta}`.toLowerCase().includes(needle));

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommandPalette();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const reset = () => {
    setQuery("");
    setActiveIndex(0);
  };

  const run = (command) => {
    dialogRef.current?.close();
    if (command.external) window.open(command.href, "_blank", "noopener");
    else {
      repeatSection(command.href);
      router.push(command.href);
    }
  };

  const move = (step) => {
    if (!matches.length) return;
    const next = (activeIndex + step + matches.length) % matches.length;
    setActiveIndex(next);
    listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && matches[activeIndex]) {
      event.preventDefault();
      run(matches[activeIndex]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id={DIALOG_ID}
      className="command-palette card"
      aria-label="Command palette"
      onClose={reset}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className="command-palette-panel">
        <div className="command-search">
          <FaMagnifyingGlass aria-hidden="true" />
          <input
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={matches.length ? `command-${activeIndex}` : undefined}
            aria-label="Search sections and links"
            placeholder="Jump to a section or link..."
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={() => dialogRef.current?.close()}
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <div className="command-list" id="command-list" role="listbox" ref={listRef}>
          {matches.map((command, index) => {
            const Icon = command.icon;
            return (
              <button
                key={command.label}
                type="button"
                id={`command-${index}`}
                role="option"
                aria-selected={index === activeIndex}
                tabIndex={-1}
                className={`command-item${index === activeIndex ? " is-active" : ""}`}
                onClick={() => run(command)}
              >
                <span className="command-item-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="command-item-text">
                  <span className="command-item-label">{command.label}</span>
                  <span className="command-item-meta">{command.meta}</span>
                </span>
              </button>
            );
          })}
        </div>
        {!matches.length && (
          <p className="command-empty" role="status">
            No matches found
          </p>
        )}
      </div>
    </dialog>
  );
}
