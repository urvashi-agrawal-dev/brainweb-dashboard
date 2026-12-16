"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CHROME_STORE_URL } from "@/lib/site";
import { Icon } from "./Icons";
import { NAV_LINKS } from "./nav";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 900px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.documentElement.classList.add("nav-open");
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.classList.remove("nav-open");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="mobile-nav">
      <button
        ref={buttonRef}
        type="button"
        className="mobile-nav-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name={open ? "x" : "menu"} size={20} />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <div id={panelId} ref={panelRef} className="mobile-nav-panel" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={close}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/dashboard" onClick={close}>
                Open Dashboard
              </Link>
            </li>
          </ul>
        </nav>
        <a
          href={CHROME_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-lg mobile-nav-cta"
          data-cta="mobile-nav"
          onClick={close}
        >
          <Icon name="plus" size={17} />
          <span>Add to Chrome — It&apos;s free</span>
          <span className="sr-only"> (opens the Chrome Web Store in a new tab)</span>
        </a>
        <p className="mobile-nav-note">No account required · Local data storage</p>
      </div>
    </div>
  );
}
