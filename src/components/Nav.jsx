"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaMagnifyingGlass, FaMoon, FaSun, FaXmark } from "react-icons/fa6";
import avatar from "@/assets/avatar.webp";
import { navLinks } from "@/data/links";
import { openCommandPalette } from "./CommandPalette";

// The desktop bar stays short; the mobile menu lists every section.
const PRIMARY_IDS = ["about", "skills", "experience", "education", "projects", "blog"];
const primaryLinks = navLinks.filter((link) => PRIMARY_IDS.includes(link.id));

function switchTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // Storage can be blocked; the theme still applies to this page view.
  }
}

/** Where supported, the new theme spreads out as a circle from the button (see nav.css). */
function toggleTheme(event) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) return switchTheme();

  const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
  const { style } = document.documentElement;
  style.setProperty("--wipe-x", `${left + width / 2}px`);
  style.setProperty("--wipe-y", `${top + height / 2}px`);
  document.startViewTransition(switchTheme);
}

/** Slides the highlight behind a desktop link, or fades it out when there is none. */
function moveHighlight(list, item) {
  list.style.setProperty("--pill-opacity", item ? 1 : 0);
  if (!item) return;
  list.style.setProperty("--pill-x", `${item.offsetLeft}px`);
  list.style.setProperty("--pill-width", `${item.offsetWidth}px`);
}

function useActiveSection(pathname) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      // A thin line across the viewport: exactly one section crosses it at a time.
      { rootMargin: "-45% 0px -55% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? active : null;
}

export default function Nav() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const linksRef = useRef(null);

  const highlightActive = () => {
    const list = linksRef.current;
    moveHighlight(list, list.querySelector(".is-active")?.parentElement);
  };

  useEffect(highlightActive, [active]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const renderLink = (link, mobile) => (
    <li key={link.id}>
      <Link
        href={`/#${link.id}`}
        className={`nav-link${mobile ? " nav-link-mobile" : ""}${active === link.id ? " is-active" : ""}`}
        aria-current={active === link.id ? "location" : undefined}
        onClick={() => setMenuOpen(false)}
      >
        {link.label}
      </Link>
    </li>
  );

  return (
    <header className="site-nav no-print">
      <div className="container nav-inner">
        <Link href="/#hero" className="nav-logo" aria-label="Suraj Sah, home">
          <Image className="nav-avatar" src={avatar} alt="" width={36} height={36} />
          <span>suraj sah</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          <ul
            ref={linksRef}
            onPointerOver={(event) => {
              const item = event.target.closest("li");
              if (item) moveHighlight(linksRef.current, item);
            }}
            onPointerLeave={highlightActive}
          >
            {primaryLinks.map((link) => renderLink(link, false))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Open command palette"
            title="Command palette (Ctrl/⌘ K)"
            onClick={openCommandPalette}
          >
            <FaMagnifyingGlass aria-hidden="true" />
          </button>
          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Toggle color theme"
            title="Toggle theme"
            onClick={toggleTheme}
          >
            <FaMoon className="theme-icon-moon" aria-hidden="true" />
            <FaSun className="theme-icon-sun" aria-hidden="true" />
          </button>
          <Link href="/#contact" className="btn btn-primary btn-sm ripple nav-cta">
            Get in Touch
          </Link>
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="nav-mobile-menu"
        className={`nav-mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile"
        inert={!menuOpen}
      >
        <ul>{navLinks.map((link) => renderLink(link, true))}</ul>
      </nav>
    </header>
  );
}
