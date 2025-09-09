"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

interface HeroProps {
  onOpenSubmit: () => void;
}

export function Hero({ onOpenSubmit }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            Turn Your Ideas Into Startups
          </h1>
          <p className="text-base md:text-lg text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
            A platform where students can submit and showcase their creative
            startup ideas, inspiring others to innovate and solve problems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              id="submit-open-btn"
              onClick={onOpenSubmit}
              className="text-base px-8"
            >
              Submit Your Idea
            </Button>
            <Button
              variant="default"
              size="lg"
              onClick={() => {
                document.getElementById("ideas")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="text-base px-8"
            >
              Explore Ideas
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: "Ideas", value: "100+" },
            { label: "Students", value: "500+" },
            { label: "Schools", value: "50+" },
            { label: "Categories", value: "12" },
          ].map((stat, index) => (
            <div key={stat.label} className="glass p-4 rounded-glass">
              <h3 className="text-2xl font-display font-bold">
                {stat.value}
              </h3>
              <p className="text-text-secondary text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
