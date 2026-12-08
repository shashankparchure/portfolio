"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";

const navigationLinks = [
  { label: "Experience", href: "#journey" },
  { label: "Skills", href: "#playbook" },
  { label: "Projects", href: "#expeditions" },
  { label: "About", href: "#about" },
];

function NavigationItem({ label, href, onClick, active }) {
  return (
    <a
      className="navigation-link"
      href={href}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
    >
      {label}
    </a>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { resolvedTheme, setTheme } = useTheme();
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);

    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const sections = navigationLinks
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const menu = menuPanelRef.current;
    const focusableElements = () =>
      Array.from(menu?.querySelectorAll("a[href], button:not([disabled])") ?? []);

    focusableElements()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;
      const items = focusableElements();
      if (!items.length) return;

      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const closeOnDesktop = () => {
      if (window.innerWidth > 700) setIsMenuOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <header className="site-navigation" data-scrolled={isScrolled}>
      <nav className="navigation-inner" aria-label="Main navigation">
        <a className="brand-mark" href="#top" aria-label="Shashank Parchure, home">
          SP<span>.</span>
        </a>

        <div className="desktop-navigation">
          {navigationLinks.map(({ label, href }) => (
            <NavigationItem
              label={label}
              href={href}
              active={activeSection === href.slice(1)}
              key={label}
            />
          ))}
        </div>

        <div className="navigation-actions">
          <a className="navigation-contact" href="#contact">
            Contact
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted
                ? `Switch to ${isDark ? "light" : "dark"} theme`
                : "Toggle color theme"
            }
            title="Toggle color theme"
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M20.3 15.2A8.2 8.2 0 0 1 8.8 3.7 8.5 8.5 0 1 0 20.3 15.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M16.5 3.5v4m-2-2h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            )}
          </button>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <button
          className="mobile-menu-backdrop"
          type="button"
          aria-label="Close navigation menu"
          tabIndex={-1}
          onClick={closeMenu}
        />
      )}
      <div
        className="mobile-menu-panel"
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isMenuOpen}
        hidden={!isMenuOpen}
        ref={menuPanelRef}
      >
            <div className="mobile-menu-header">
              <a className="brand-mark" href="#top" onClick={closeMenu}>
                SP<span>.</span>
              </a>
              <button
                className="menu-close"
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="mobile-navigation-links">
              {navigationLinks.map(({ label, href }) => (
                <NavigationItem
                  label={label}
                  href={href}
                  active={activeSection === href.slice(1)}
                  key={label}
                  onClick={closeMenu}
                />
              ))}
            </div>
            <a className="mobile-menu-contact" href="#contact" onClick={closeMenu}>
              Contact
            </a>
      </div>
    </header>
  );
}
