"use client";

import { motion, useReducedMotion } from "framer-motion";

import { MOTION, MOTION_VARIANTS } from "@/lib/motion-tokens";

export function MotionFadeIn({
  children,
  className = "",
  delay = 0,
  as = "div",
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    const Tag = as === "section" ? "section" : "div";
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      data-reveal=""
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: MOTION.viewportAmount }}
      variants={MOTION_VARIANTS.fadeUp}
      custom={delay}
    >
      {children}
    </MotionTag>
  );
}

export function MotionStagger({
  children,
  className = "",
  as = "div",
  "aria-label": ariaLabel,
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    const Tag = as === "ul" ? "ul" : "div";
    return <Tag className={className} aria-label={ariaLabel}>{children}</Tag>;
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      aria-label={ariaLabel}
      data-reveal=""
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: MOTION.viewportAmount }}
      variants={MOTION_VARIANTS.staggerContainer}
    >
      {children}
    </MotionTag>
  );
}

export function MotionStaggerItem({
  children,
  className = "",
  as = "div",
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    const Tag = as === "li" ? "li" : "div";
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag className={className} data-reveal="" variants={MOTION_VARIANTS.staggerItem}>
      {children}
    </MotionTag>
  );
}
