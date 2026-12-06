"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { profile } from "@/data/content";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const mid = window.innerHeight * 0.45;
      const current = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= mid && r.bottom > mid;
      });
      setActive(current?.id ?? "");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Slide the highlight pill under the active link (desktop layout).
  const placePill = useCallback(() => {
    const pill = pillRef.current;
    const list = listRef.current;
    if (!pill || !list) return;
    const link = active ? list.querySelector<HTMLElement>(`a[href="#${active}"]`) : null;
    if (!link) {
      pill.style.opacity = "0";
      return;
    }
    const linkBox = link.getBoundingClientRect();
    const wrapBox = (pill.offsetParent ?? list).getBoundingClientRect();
    pill.style.opacity = "1";
    pill.style.width = `${linkBox.width}px`;
    pill.style.transform = `translateX(${linkBox.left - wrapBox.left}px)`;
  }, [active]);

  useLayoutEffect(() => {
    placePill();
    window.addEventListener("resize", placePill);
    document.fonts?.ready.then(placePill);
    return () => window.removeEventListener("resize", placePill);
  }, [placePill]);

  // Close the mobile menu with Escape or when the viewport grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="container nav" aria-label="Main">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand-name">{profile.name}</span>
        </a>

        <div className="nav-links-wrap">
          <ul id="nav-menu" ref={listRef} className={`nav-links${open ? " is-open" : ""}`}>
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <span ref={pillRef} className="nav-pill" aria-hidden="true" />
        </div>

        <div className="nav-actions">
          {profile.resume && (
            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${profile.resume}`}
              className="btn btn-ghost btn-sm nav-resume"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DownloadIcon /> Résumé
            </a>
          )}
          <ThemeToggle />
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
}
