"use client";

import React from "react";
import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-accent z-[100] origin-left pointer-events-none"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
