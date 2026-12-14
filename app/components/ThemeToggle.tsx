"use client";

import { useEffect } from "react";
import { SunMoon } from "lucide-react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  useEffect(() => {
    const saved = localStorage.getItem("goodthings-theme") as Theme | null;
    const initial = saved === "dark" || saved === "light"
      ? saved
      : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("goodthings-theme", next);
  }

  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle dark and light mode" title="Toggle dark and light mode">
    <SunMoon size={17}/>
    <span>Theme</span>
  </button>;
}
