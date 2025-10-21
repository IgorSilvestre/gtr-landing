"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const Acting = () => {
  const textAnimation = useScrollAnimation({ threshold: 0.3 });
  const imageAnimation = useScrollAnimation({ threshold: 0.4 });

  return (
    <section className="bg-[#84A0BA] lg:flex lg:flex-row lg:justify-between lg:h-[460px]">
      {/* Text Content */}
      <motion.div
        ref={textAnimation.ref}
        style={textAnimation.style}
        className="flex flex-col justify-between px-[24px] lg:px-[76px] py-[60px] lg:py-[80px] "
      >
        <p
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[14px] text-[#FFFFFF] leading-[100%] font-normal uppercase md:mb-8 mb-[150px] lg:mb-0"
        >
          Atuação Nacional
        </p>

        <p
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[24px] lg:text-[26px] text-[#FFFFFF] leading-[130%] font-normal max-w-[622px]"
        >
          A GTR Investimentos atua em todo o território nacional, com capacidade
          de identificar e executar oportunidades em diversas regiões,
          adaptando-se às dinâmicas locais e oferecendo soluções personalizadas
          para cada cliente.
        </p>
      </motion.div>

      {/* Image */}
      <motion.div
        ref={imageAnimation.ref}
        style={imageAnimation.style}
        className=""
      >
        {/* Desktop Image */}
        <div className="hidden lg:block h-full">
          <Image
            src="/Desktop/sobre/atuacao.webp"
            alt="Atuação Nacional GTR"
            width={628}
            height={460}
            className="w-[628px] h-[460px] object-cover"
          />
        </div>

        {/* Mobile Image */}
        <div className="block lg:hidden">
          <Image
            src="/Mobile/sobre/atuacao.webp"
            alt="Atuação Nacional GTR"
            width={390}
            height={460}
            className="w-full h-[460px] object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Acting;
