"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const linesDesktop = [
  "Com uma trajetória marcada por confiança ",
  "e estratégia,a GTR consolida operações ",
  "que movimentam bilhões e conecta ",
  "investidores em todo o Brasil.",
];

const linesMobile = [
  "Com uma trajetória marcada",
  "por confiança e estratégia, a",
  "GTR consolida operações que",
  "movimentam bilhões e",
  "conectam investidores em",
  "todo o Brasil.",
];

export default function TrajectoryText() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const offset = isMobile
    ? ["start end" as const, "end 90px" as const]
    : ["start end" as const, "end -700px" as const];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });
  const maxLines = Math.max(linesDesktop.length, linesMobile.length);
  const lines = isMobile ? linesMobile : linesDesktop;

  const progresses = Array.from({ length: maxLines }).map((_, i) => {
    const start = i / maxLines;
    const end = (i + 1) / maxLines;
    const raw = useTransform(scrollYProgress, [start, end], [0, 1], {
      clamp: true,
    });
    return useSpring(raw, { stiffness: 120, damping: 30 });
  });

  return (
    <section
      id="trajetoria"
      ref={ref}
      className="pt-[60px] md:pt-[80px] lg:pt-[115px] md:px-[40px] lg:px-[76px]"
    >
      <div className="max-w-[1440px] mx-auto space-y-6 px-[24px] lg:px-0">
        {lines.map((line, i) => (
          <FillLine key={i} text={line} progress={progresses[i]} />
        ))}
      </div>
    </section>
  );
}

function FillLine({ text, progress }: { text: string; progress: any }) {
  const [gradient, setGradient] = useState(
    `linear-gradient(90deg, #1A2742 0%, #84A0BA 0%)`
  );

  useEffect(() => {
    const update = (v: number) => {
      const pct = Math.max(0, Math.min(1, v));
      const filled = "#1A2742";
      const base = "#84A0BA";
      setGradient(
        `linear-gradient(90deg, ${filled} ${pct * 100}%, ${base} ${pct * 100}%)`
      );
    };

    if (progress && typeof progress.onChange === "function") {
      const initial = typeof progress.get === "function" ? progress.get() : 0;
      update(initial);

      const unsubscribe = progress.onChange((v: number) => update(v));
      return () => {
        if (typeof unsubscribe === "function") unsubscribe();
      };
    } else {
      update(Number(progress) || 0);
    }
  }, [progress]);

  return (
    <motion.h2
      className="text-[24px] md:text-[38px] lg:text-[46px] font-normal leading-[120%] max-w-[984px] mb-[4px]"
      style={{
        fontFamily: "var(--font-rockwell)",
        backgroundImage: gradient,
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 100%",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
    </motion.h2>
  );
}
