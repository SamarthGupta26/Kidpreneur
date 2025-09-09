"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BlobBackground } from "@/components/ui/BlobBackground";
import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { SideDrawer } from "@/components/ui/SideDrawer";

// Types
type Idea = {
  id: string;
  title: string;
  problem: string;
  solution: string;
  category: string;
  studentName?: string;
  school?: string;
  createdAt: string;
};

// No seed data – start empty

export default function Home() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [drawerIdea, setDrawerIdea] = useState<Idea | null>(null);
  const [toast, setToast] = useState<string>("");

  // Form state
  const [form, setForm] = useState({
    title: "",
    problem: "",
    solution: "",
    category: "",
    studentName: "",
    school: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load and persist ideas
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? localStorage.getItem("kidpreneur:ideas") : null;
      if (raw) {
        setIdeas(JSON.parse(raw));
      } else {
        setIdeas([]);
      }
    } catch (e) {
      setIdeas([]);
    }
  }, []);

  // Auto-open drawer if URL contains a matching idea hash
  useEffect(() => {
    if (typeof window === "undefined") return;
    function syncFromHash() {
      const hash = window.location.hash;
      if (hash && hash.startsWith("#idea-")) {
        const id = hash.replace("#idea-", "");
        const match = ideas.find((i) => i.id === id);
        if (match) setDrawerIdea(match);
      } else {
        setDrawerIdea(null);
      }
    }
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [ideas]);

  useEffect(() => {
    try {
      if (ideas.length) localStorage.setItem("kidpreneur:ideas", JSON.stringify(ideas));
    } catch {}
  }, [ideas]);

  const categories = useMemo(() => {
    const all = Array.from(new Set(ideas.map((i) => i.category).filter(Boolean)));
    return ["Education", "Environment", "Social Impact", "Technology", "Health", ...all.filter((c) => !["Education","Environment","Social Impact","Technology","Health"].includes(c))];
  }, [ideas]);

  const filteredIdeas = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ideas
      .filter((i) => (category ? i.category.toLowerCase() === category.toLowerCase() : true))
      .filter((i) =>
        q
          ? [i.title, i.problem, i.solution, i.category, i.studentName ?? "", i.school ?? ""].some((f) => f.toLowerCase().includes(q))
          : true
      )
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [ideas, search, category]);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.title.trim()) next.title = "Title is required";
    if (!form.problem.trim()) next.problem = "Problem is required";
    if (!form.solution.trim()) next.solution = "Solution is required";
    if (!form.category.trim()) next.category = "Category is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function resetForm() {
    setForm({ title: "", problem: "", solution: "", category: "", studentName: "", school: "" });
    setErrors({});
  }

  function onSubmitIdea(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const lastAt = Number(localStorage.getItem("kidpreneur:lastSubmitAt") || 0);
    const now = Date.now();
    if (now - lastAt < 15_000) {
      alert("Please wait a few seconds before submitting another idea.");
      return;
    }
    const newIdea: Idea = {
      id: crypto.randomUUID(),
      title: form.title.trim(),
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      category: form.category.trim(),
      studentName: form.studentName.trim() || undefined,
      school: form.school.trim() || undefined,
      createdAt: new Date().toISOString(),
    };
    setIdeas((prev) => [newIdea, ...prev]);
    setIsSubmitOpen(false);
    resetForm();
    localStorage.setItem("kidpreneur:lastSubmitAt", String(now));
    // Update URL with deep link hash
    try {
      const url = new URL(window.location.href);
      url.hash = `idea-${newIdea.id}`;
      history.replaceState(null, "", url);
      setToast("Idea submitted");
    } catch {}
  }

  return (
    <>
      <BlobBackground />
      <main className="relative">
        <Hero onOpenSubmit={() => setIsSubmitOpen(true)} />
        <AnimatePresence>
          {isSubmitOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/60 backdrop-blur-glass" onClick={() => setIsSubmitOpen(false)} />
              <motion.div
                className="relative z-10 w-full max-w-2xl glass p-6 rounded-modal"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">Submit Your Idea</h3>
                    <p className="text-text-secondary text-sm">Share your startup idea and the problem it solves.</p>
                  </div>
                  <Button variant="ghost" size="icon" aria-label="Close" onClick={() => setIsSubmitOpen(false)}>
                    ✕
                  </Button>
                </div>

                <form onSubmit={onSubmitIdea} className="space-y-4">
                  <Input
                    label="Idea Title"
                    placeholder="e.g., EcoTrack"
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    error={errors.title}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Category"
                      placeholder="e.g., Environment, Education, Technology"
                      value={form.category}
                      onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                      error={errors.category}
                    />
                    <Input
                      label="Student Name (optional)"
                      placeholder="Your name"
                      value={form.studentName}
                      onChange={(e) => setForm((f) => ({ ...f, studentName: e.target.value }))}
                    />
                  </div>
                  <Input
                    label="School (optional)"
                    placeholder="Your school"
                    value={form.school}
                    onChange={(e) => setForm((f) => ({ ...f, school: e.target.value }))}
                  />
                  <Textarea
                    label="Problem"
                    placeholder="What problem does your idea solve?"
                    rows={3}
                    value={form.problem}
                    onChange={(e) => setForm((f) => ({ ...f, problem: e.target.value }))}
                    error={errors.problem}
                  />
                  <Textarea
                    label="Solution"
                    placeholder="How does your idea solve the problem?"
                    rows={4}
                    value={form.solution}
                    onChange={(e) => setForm((f) => ({ ...f, solution: e.target.value }))}
                    error={errors.solution}
                  />
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button type="button" variant="ghost" onClick={() => { resetForm(); setIsSubmitOpen(false); }}>Cancel</Button>
                    <Button
                      type="submit"
                      variant="primary"
                      onClick={async () => {
                        // Fire-and-forget API insert; localStorage is source of truth
                        const idea = {
                          id: crypto.randomUUID(),
                          title: form.title.trim(),
                          problem: form.problem.trim(),
                          solution: form.solution.trim(),
                          category: form.category.trim(),
                          studentName: form.studentName.trim() || undefined,
                          school: form.school.trim() || undefined,
                          createdAt: new Date().toISOString(),
                        };
                        try {
                          await fetch("/api/ideas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(idea) });
                        } catch {}
                      }}
                    >
                      Submit Idea
                    </Button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Ideas Section */}
        <section id="ideas" className="px-4 py-20">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">Student Ideas</h2>
            <p className="text-text-secondary text-center mb-12 max-w-2xl mx-auto">
              Discover innovative solutions created by students from around the world
            </p>

            {/* Filter Controls */}
            <div className="flex flex-wrap gap-4 mb-8 justify-center items-center">
              <div className="w-full max-w-xl">
                <Input placeholder="Search ideas..." className="w-full" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="glass px-4 py-2 rounded-glass text-text-primary bg-transparent border border-glass-stroke hover:bg-glass-highlight transition-colors"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-background">
                    {c}
                  </option>
                ))}
              </select>
              <select
                onChange={(e) => {
                  const v = e.target.value;
                  setIdeas((prev) =>
                    [...prev].sort((a, b) => (v === "oldest" ? (a.createdAt > b.createdAt ? 1 : -1) : (a.createdAt < b.createdAt ? 1 : -1)))
                  );
                }}
                className="glass px-4 py-2 rounded-glass text-text-primary bg-transparent border border-glass-stroke hover:bg-glass-highlight transition-colors"
                defaultValue="newest"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
              </select>
              <Button variant="ghost" onClick={() => { setSearch(""); setCategory(""); }}>Clear</Button>
            </div>

            {/* Ideas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence initial={false}>
              {filteredIdeas.map((idea, index) => (
                <Card key={idea.id} delay={index * 0.1}>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="font-display text-xl font-semibold text-text-primary">
                        {idea.title}
                      </h3>
                      <Tag variant="primary">{idea.category}</Tag>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider mb-1">
                          Problem
                        </p>
                        <p className="text-sm text-text-secondary">
                          {idea.problem}
                        </p>
                      </div>
                      
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider mb-1">
                          Solution
                        </p>
                        <p className="text-sm text-text-secondary">
                          {idea.solution}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-glass-stroke flex items-center justify-between">
                      <div className="text-xs text-text-muted">
                        <p>{idea.studentName}</p>
                        <p>{idea.school}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(`${idea.title} — ${idea.problem} / ${idea.solution}`); setToast("Copied text"); }}>Copy</Button>
                        <Button size="sm" variant="ghost" onClick={() => { setDrawerIdea(idea); try { const url = new URL(window.location.href); url.hash = `idea-${idea.id}`; history.replaceState(null, "", url); } catch {} }}>Details</Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              </AnimatePresence>
            </div>

            {filteredIdeas.length === 0 && (
              <div className="text-center text-text-secondary mt-16">
                <div className="glass inline-block px-6 py-4 rounded-glass">
                  No ideas match your search. Try a different keyword or category.
                </div>
              </div>
            )}
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-4 py-20 border-t border-glass-stroke">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-1">
              <h3 className="font-display text-2xl font-semibold">About Kidpreneur</h3>
            </div>
            <div className="md:col-span-2 space-y-4 text-text-secondary">
              <p>Kidpreneur is a minimal, focused space for student founders to share ideas with clarity. Submit your idea, state the problem, and explain your solution.</p>
              <p>Our design is intentionally simple—black, white, and blue—so content leads. Everything is responsive, keyboard-accessible, and fast.</p>
              <div className="flex flex-wrap gap-3">
                <span className="text-xs px-2.5 py-1 rounded-pill bg-glass-surface border border-glass-stroke">Local drafts</span>
                <span className="text-xs px-2.5 py-1 rounded-pill bg-glass-surface border border-glass-stroke">Quick copy</span>
                <span className="text-xs px-2.5 py-1 rounded-pill bg-glass-surface border border-glass-stroke">Sort & filter</span>
                <span className="text-xs px-2.5 py-1 rounded-pill bg-glass-surface border border-glass-stroke">Light/Dark</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SideDrawer open={!!drawerIdea} title={drawerIdea?.title} onClose={() => { setDrawerIdea(null); try { const url = new URL(window.location.href); url.hash = ""; history.replaceState(null, "", url); } catch {} }}>
        {drawerIdea && (
          <div className="space-y-4">
            <div className="text-xs text-text-muted">Category</div>
            <div className="text-sm">{drawerIdea.category}</div>
            <div className="text-xs text-text-muted">Problem</div>
            <div className="text-sm text-text-secondary">{drawerIdea.problem}</div>
            <div className="text-xs text-text-muted">Solution</div>
            <div className="text-sm text-text-secondary">{drawerIdea.solution}</div>
            {(drawerIdea.studentName || drawerIdea.school) && (
              <div className="pt-2 border-t border-glass-stroke text-xs text-text-secondary">
                <div>{drawerIdea.studentName}</div>
                <div>{drawerIdea.school}</div>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <Button size="sm" onClick={() => { navigator.clipboard.writeText(`${drawerIdea.title} — ${drawerIdea.problem} / ${drawerIdea.solution}`); }}>Copy</Button>
              <Button size="sm" variant="ghost" onClick={() => { try { navigator.clipboard.writeText(window.location.href); setToast("Link copied"); } catch {} }}>Copy link</Button>
              <Button size="sm" variant="ghost" onClick={() => setDrawerIdea(null)}>Close</Button>
            </div>
          </div>
        )}
      </SideDrawer>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 glass px-4 py-2 rounded-pill text-sm"
            onAnimationComplete={() => { setTimeout(() => setToast(""), 1200); }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
