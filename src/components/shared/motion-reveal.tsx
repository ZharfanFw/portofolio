"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type HTMLMotionProps,
  type MotionValue,
  type Variants,
} from "framer-motion";
import { useIsDesktop } from "@/lib/use-media-query";

export const DH_EASE = [0.16, 1, 0.3, 1] as const;

interface MotionRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale-up";
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const variantsMap: Record<NonNullable<MotionRevealProps["variant"]>, Variants> = {
  "fade-up": {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-down": {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-left": {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
  },
  "fade-right": {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  },
  "scale-up": {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1 },
  },
};

export function MotionReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.45,
  className = "",
  once = true,
  ...props
}: MotionRevealProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: "some" }}
      variants={variantsMap[variant]}
      transition={{ duration, delay, ease: DH_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.58, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  );
}

function DesktopScrubParagraph({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.95", "start 0.35"],
  });

  const words = text.split(" ");

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <ScrubWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

export function ScrollScrubText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const isDesktop = useIsDesktop();

  if (isDesktop) {
    return <DesktopScrubParagraph text={text} className={className} />;
  }

  // Single lightweight reveal on mobile instead of 26 scroll-linked word nodes.
  return (
    <motion.p
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: DH_EASE }}
      className={className}
    >
      {text}
    </motion.p>
  );
}
