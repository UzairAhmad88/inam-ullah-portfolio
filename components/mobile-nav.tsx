"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["Home", "#home"], ["About", "#about"], ["Projects", "#projects"], ["Services", "#services"], ["Contact", "#contact"]];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) { if (event.key === "Escape") setOpen(false); }
    function handlePointerDown(event: MouseEvent) { if (containerRef.current && !containerRef.current.contains(event.target as Node)) setOpen(false); }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => { document.removeEventListener("keydown", handleKeyDown); document.removeEventListener("mousedown", handlePointerDown); };
  }, [open]);

  return <div className="mobile-nav" ref={containerRef}>
    <button type="button" className="menu-toggle" onClick={() => setOpen(value => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu-panel">{open ? <X size={21} aria-hidden="true"/> : <Menu size={21} aria-hidden="true"/>}</button>
    {open && <nav id="mobile-menu-panel" className="mobile-menu" aria-label="Mobile navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav>}
  </div>;
}
