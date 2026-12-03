"use client";

import { useState } from "react";
import BotMark from "./BotMark";

const links = [
  { label: "Demo", href: "#demo" },
  { label: "Features", href: "#features" },
  { label: "Use cases", href: "#use-cases" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("relay-theme", dark ? "dark" : "light");
    } catch {}
  }

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#top"><BotMark /> Relay</a>
        <nav id="primary-nav" aria-label="Primary" data-open={open}>
          {links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="cluster">
          <button className="button" type="button" onClick={toggleTheme}>Toggle theme</button>
          <button className="button menu-toggle" type="button" aria-controls="primary-nav"
            aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
