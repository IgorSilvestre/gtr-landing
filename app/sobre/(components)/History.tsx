"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useScrollAnimation } from '@/app/hooks/useScrollAnimation'

const linesDesktop = [
  "A GTR Investimentos & Participações",
  "é uma boutique de investimentos",
  "consolidada, com foco em soluções",
  "financeiras e imobiliárias estratégicas.",
];

const linesMobile = [
  "A GTR Investimentos &",
  "Participações",
  "é uma boutique de,",
  "investimentos consolidada,",
  "com foco em soluções",
  "financeiras e imobiliárias",
  "estratégicas.",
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
    <div ref={ref} className="max-w-[815px]">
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
      className="text-[24px] md:text-[38px] lg:text-[46px] font-normal leading-[125%] mb-[4px]"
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

export default function History() {
  const titleAnimation = useScrollAnimation({ threshold: 0.2 })
  const contentAnimation = useScrollAnimation({ threshold: 0.3 })

  return (
    <>
      <section className="px-[24px] md:px-[40px] lg:px-[76px] py-[60px] lg:py-[120px]">
        <div className="max-w-[1440px] mx-auto">
          <div className=" flex flex-col lg:flex-row justify-between gap-[40px] lg:gap-[200px]">
            <motion.p
              ref={titleAnimation.ref}
              style={{
                fontFamily: "var(--font-rockwell)",
                ...titleAnimation.style
              }}
              className="text-[14px] text-[rgb(127,127,127)] leading-[100%] font-normal uppercase"
            >
              História
            </motion.p>
            <motion.div 
              ref={contentAnimation.ref}
              style={contentAnimation.style}
              className="flex flex-col gap-[24px] lg:gap-[20px]"
            >
              <AnimatedTitle />
              <div className="max-w-[790px]">
                <p className="text-[16px] lg:text-[18px] text-[#757575] max-w-[824px] font-light">
                  Fundada com o propósito de oferecer expertise diferenciada, a
                  GTR se destaca pela sua atuação de ponta e profundo
                  conhecimento do mercado.
                </p>
                <p className="text-[16px] lg:text-[18px] text-[#757575] max-w-[824px] mt-[20px] font-light">
                  Somos especialistas em otimizar ativos e capital para nossos
                  clientes. Com uma abordagem consultiva e inovadora, entregamos
                  resultados consistentes e construímos parcerias duradouras.
                  Nossa equipe é composta por profissionais experientes
                  dedicados a maximizar o valor dos seus investimentos.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
