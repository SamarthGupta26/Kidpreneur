"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
}

export function Card({ children, className, animate = true, delay = 0 }: CardProps) {
  const CardComponent = animate ? motion.div : "div";
  
  const props = animate
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, delay },
        whileHover: { y: -2, transition: { duration: 0.15 } },
      }
    : {};

  return (
    <CardComponent
      className={cn(
        "glass glass-hover p-6 transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </CardComponent>
  );
}
