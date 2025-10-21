"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "motion/react";

type ScrollOffset =
  | "start end"
  | "end start"
  | "start start"
  | "end end"
  | "start center"
  | "center end"
  | "center center";

interface UseScrollAnimationOptions {
  offset?: [ScrollOffset, ScrollOffset];
  threshold?: number;
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const { offset = ["start end", "end start"], threshold = 0.1 } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  // Animação de opacity (fade in)
  const opacity = useTransform(scrollYProgress, [0, threshold], [0, 1]);

  // Animação de translação Y (slide up)
  const y = useTransform(scrollYProgress, [0, threshold], [50, 0]);

  // Animação de scale (zoom in)
  const scale = useTransform(scrollYProgress, [0, threshold], [0.95, 1]);

  return {
    ref,
    scrollYProgress,
    opacity,
    y,
    scale,
    style: {
      opacity,
      y,
      scale,
    },
  };
}

export function useStaggeredScrollAnimation(
  itemCount: number,
  options: UseScrollAnimationOptions = {}
) {
  const ref = useRef<HTMLDivElement>(null);
  const { offset = ["start end", "end start"], threshold = 0.2 } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const animations = Array.from({ length: itemCount }, (_, index) => {
    const delay = index * 0.1;
    const start = delay;
    const end = threshold + delay;

    return {
      opacity: useTransform(scrollYProgress, [start, end], [0, 1]),
      y: useTransform(scrollYProgress, [start, end], [50, 0]),
      scale: useTransform(scrollYProgress, [start, end], [0.95, 1]),
    };
  });

  return {
    ref,
    scrollYProgress,
    animations,
  };
}

export function useIntenseScrollAnimation(
  options: UseScrollAnimationOptions = {}
) {
  const ref = useRef<HTMLDivElement>(null);
  const { offset = ["start end", "end start"], threshold = 0.1 } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  // Animações mais intensas
  const opacity = useTransform(scrollYProgress, [0, threshold], [0, 1]);
  const y = useTransform(scrollYProgress, [0, threshold], [100, 0]); // mais movimento
  const scale = useTransform(scrollYProgress, [0, threshold], [0.8, 1]); // mais zoom

  return {
    ref,
    scrollYProgress,
    opacity,
    y,
    scale,
    style: {
      opacity,
      y,
      scale,
    },
  };
}

export function useIntenseStaggeredScrollAnimation(
  itemCount: number,
  options: UseScrollAnimationOptions = {}
) {
  const ref = useRef<HTMLDivElement>(null);
  const { offset = ["start end", "end start"], threshold = 0.2 } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const animations = Array.from({ length: itemCount }, (_, index) => {
    const delay = index * 0.15; // delay maior
    const start = delay;
    const end = threshold + delay;

    return {
      opacity: useTransform(scrollYProgress, [start, end], [0, 1]),
      y: useTransform(scrollYProgress, [start, end], [100, 0]), // mais movimento
      scale: useTransform(scrollYProgress, [start, end], [0.8, 1]), // mais zoom
    };
  });

  return {
    ref,
    scrollYProgress,
    animations,
  };
}
