"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const Loteamento = () => {
  const { ref: titleRef, style: titleStyle } = useScrollAnimation();
  const { ref: textRef, style: textStyle } = useScrollAnimation();
  const { ref: desktopImageRef, style: desktopImageStyle } =
    useScrollAnimation();
  const { ref: mobileImageRef, style: mobileImageStyle } = useScrollAnimation();
  return (
    <section
      className="bg-[var(--color-primary-dark)] lg:flex lg:flex-row lg:justify-between lg:h-[450px] scroll-mt-[70px] lg:scroll-mt-[65px]"
      id="loteamento"
    >
      {/* Text Content */}
      <div className="flex flex-col justify-center px-[24px] lg:px-[76px] py-[60px] lg:py-[80px] ">
        <motion.p
          className="text-[24px] lg:text-[32px] text-[#FFFFFF] leading-[130%] font-normal lg:max-w-[622px] mb-[25px]  max-w-[279px]"
          ref={titleRef}
          style={{ ...titleStyle, fontFamily: "var(--font-rockwell)" }}
        >
          Loteamentos e Incorporação Imobiliária
        </motion.p>
        <motion.div className="" ref={textRef} style={textStyle}>
          <p className="text-[16px] lg:text-[18px] text-[#FFFFFF]  font-light mb-[20px] max-w-[660px] leading-[140%]">
            No setor imobiliário, operamos com foco em loteamentos residenciais
            e empreendimentos verticais, conectando investidores estratégicos a
            projetos com alto potencial de valorização. Nossa atuação é pautada
            na identificação de oportunidades conforme o perfil socioeconômico
            de cada região, respeitando as diretrizes urbanísticas e padrões
            exigidos por estado e município.
          </p>
        </motion.div>
      </div>

      {/* Image */}
      <div className="">
        {/* Desktop Image */}
        <motion.div
          className="hidden lg:block h-full"
          ref={desktopImageRef}
          style={desktopImageStyle}
        >
          <Image
            src="/Desktop/desenvolvimento/loteamento.webp"
            alt="Imagem  GTR"
            width={628}
            height={450}
            className="w-[628px] h-[450px] object-cover"
          />
        </motion.div>

        {/* Mobile Image */}
        <motion.div
          className="block lg:hidden"
          ref={mobileImageRef}
          style={mobileImageStyle}
        >
          <Image
            src="/Mobile/desenvolvimento/loteamento.webp"
            alt="Imagem GTR"
            width={390}
            height={500}
            className="w-full h-[500px] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Loteamento;
