"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 transition-all", scrolled ? "backdrop-blur-glass bg-glass-surface/70 border-b border-glass-stroke" : "bg-transparent")}> 
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-pill bg-accent-cyan" />
          <span className="font-display text-lg font-semibold tracking-wide">Kidpreneur</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          <a href="#ideas" className="hover:text-text-primary transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById("ideas")?.scrollIntoView({ behavior: "smooth" }); }}>Ideas</a>
          <a href="#" className="hover:text-text-primary transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById("submit-open-btn")?.click(); }}>Submit</a>
          <a href="#about" className="hover:text-text-primary transition-colors" onClick={(e) => { e.preventDefault(); document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); }}>About</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button data-open-submit variant="primary" size="sm" onClick={() => document.getElementById("submit-open-btn")?.click()}>Submit</Button>
        </div>
      </div>
    </header>
  );
}


