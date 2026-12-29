"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function ScrollWord({ word, range, progress }: WordProps) {
  const opacity = useTransform(progress, range, [0.28, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.55"],
  });

  const words = text.split(" ");

  if (prefersReducedMotion) {
    return <p className={cn("text-[#F5F5F5]", className)}>{text}</p>;
  }

  return (
    <p ref={containerRef} aria-label={text} className={cn("text-[#F5F5F5]", className)}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = start + 1 / words.length;
        return (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
}
