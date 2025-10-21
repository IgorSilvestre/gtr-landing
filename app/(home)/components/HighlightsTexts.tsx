"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function HighlightsText() {
  const titleAnimation = useScrollAnimation({ threshold: 0.3 });

  return (
    <>
      <section className="px-[24px] md:px-[40px] lg:px-[76px] pt-[60px] pb-[40px] lg:pb-[60px] lg:pt-[140px]">
        <div className="max-w-[1440px] mx-auto">
          <motion.h2
            ref={titleAnimation.ref}
            style={titleAnimation.style}
            className="text-[24px] md:text-[38px] lg:text-[46px] leading-[110%] lg:leading-[100%] font-normal max-w-[927px]"
          >
            Destaques de operações que reforçam nossa{" "}
            <span className="text-[#84A0BA]">experiência e a confiança</span> de
            investidores em todo o Brasil.
          </motion.h2>
        </div>
      </section>
    </>
  );
}
