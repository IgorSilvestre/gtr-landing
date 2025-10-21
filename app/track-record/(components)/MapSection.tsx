"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const linesDesktop = [
  "Estamos presentes em",
  "diferentes estados do Brasil,",
  "conectando investidores a",
  "oportunidades estratégicas",
  "e expandindo nossa atuação",
  "de forma consistente.",
];

const linesMobile = [
  "Estamos presentes em",
  "diferentes estados do Brasil,",
  "conectando investidores a",
  "oportunidades estratégicas ",
  "e expandindo nossa",
  "atuação de forma",
  "consistente.",
];

function AnimatedTitle() {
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
    <div ref={ref}>
      {lines.map((line, i) => (
        <FillLine key={i} text={line} progress={progresses[i]} />
      ))}
    </div>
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
      className="text-[24px] md:text-[38px] lg:text-[46px] font-normal leading-[130%] mb-[4px]"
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

const MapSection = () => {
  const { ref: mapRef, style: mapStyle } = useScrollAnimation();
  return (
    <section className="relative lg:pb-[180px] pb-[460px] bg-white overflow-hidden">
      {/* Container com padding apenas à esquerda */}
      <div className="pl-[24px] md:pl-[40px] lg:pl-[76px]">
        <div className="max-w-[1440px] mx-auto relative">
          {/* Texto: on small screens place at the top; on lg keep large top padding and original width */}
          <div className="lg:max-w-[657px] max-w-[339px] pt-[54px] relative z-10 lg:pt-[580px]">
            <AnimatedTitle />
          </div>

          <motion.div
            className="absolute top-[320px] lg:top-[130px] right-0 lg:right-[-10px] z-0"
            ref={mapRef}
            style={mapStyle}
          >
            <div className="relative">
              {/* Desktop image (lg and up) */}
              <Image
                src="/Desktop/track/trackMap.webp"
                alt="Mapa do Brasil - Presença GTR Investimentos"
                width={900}
                height={936}
                className="hidden lg:block w-[900px] h-auto object-contain opacity-90"
              />

              {/* Mobile image (below lg) */}
              <Image
                src="/Mobile/track/trackMap.webp"
                alt="Mapa do Brasil - Presença GTR Investimentos (mobile)"
                width={390}
                height={360}
                className="block lg:hidden w-[390px] h-auto object-contain opacity-90"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
