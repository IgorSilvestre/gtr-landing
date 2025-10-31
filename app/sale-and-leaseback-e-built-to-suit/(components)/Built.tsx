"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

const Built = () => {
  const sectionAnimation = useScrollAnimation({ threshold: 0.3 });

  return (
    <motion.section
      ref={sectionAnimation.ref}
      style={sectionAnimation.style}
      className="bg-[#1A2742] lg:flex lg:flex-row lg:justify-between lg:h-[460px]"
    >
      {/* Text Content */}
      <div
        id="built"
        className="flex flex-col justify-center px-[24px] lg:px-[76px] py-[60px] lg:py-[80px] scroll-mt-[80px] lg:scroll-mt-[140px]"
      >
        <p
          style={{ fontFamily: "var(--font-rockwell)" }}
          className="text-[24px] lg:text-[32px] text-[#FFFFFF] leading-[130%] font-normal lg:max-w-[622px] mb-[25px]  max-w-[279px]"
        >
          Built to Suit
        </p>
        <div className="">
          <p className="text-[16px] lg:text-[18px] text-[#FFFFFF]  font-light mb-[20px] max-w-[660px] leading-[140%]">
            Cada vez mais utilizado, o built to suit é um contrato de locação no
            qual uma empresa encomenda a construção ou a reforma de imóvel para
            atender às suas necessidades, criando assim um contrato de locação
            geralmente por 15 anos.
          </p>
          <p className="text-[16px] lg:text-[18px] text-[#FFFFFF]  font-light  max-w-[660px] leading-[140%] ">
            A empresa/locatária se beneficia com tal contrato na medida em que
            não imobiliza capital para construir novas instalações adequadas à
            sua atividade. Por outro lado, o investidor terá o retorno desse
            capital mais o valor da locação, ficando assim assegurado de que
            terá o investimento restituído e o rendimento garantido durante o
            prazo do contrato de locação.
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="">
        {/* Desktop Image */}
        <div className="hidden lg:block h-full">
          <Image
            src="/Desktop/sale/built.webp"
            alt="Imagem  GTR"
            width={628}
            height={460}
            className="w-[628px] h-[460px] object-cover"
          />
        </div>

        {/* Mobile Image */}
        <div className="block lg:hidden">
          <Image
            src="/Mobile/sale/built.webp"
            alt="Imagem GTR"
            width={390}
            height={460}
            className="w-full h-[460px] object-cover"
          />
        </div>
      </div>
    </motion.section>
  );
};

export default Built;
