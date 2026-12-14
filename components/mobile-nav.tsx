 "use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Work", "#work"],
    ["Services", "#services"],
    ["Skills", "#skills"],
    ["Contact", "#contact"]
  ];

  return (
    <div className="mobile-nav">
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X size={22}/> : <Menu size={22}/>}
      </button>
      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </div>
  );
}
