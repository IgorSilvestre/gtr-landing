"use client";

import { motion } from "motion/react";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

export default function Services() {
  const titleAnimation = useScrollAnimation({ threshold: 0.2 });
  const contentAnimation = useScrollAnimation({ threshold: 0.3 });

  return (
    <>
      <section className="px-[24px] md:px-[40px] lg:px-[76px] pt-[60px] pb-[78px] lg:pb-[60px] lg:pt-[140px]">
        <div className="max-w-[1440px] mx-auto">
          <div className=" flex flex-col lg:flex-row justify-between gap-[20px] lg:gap-[158px]">
            <motion.p
              ref={titleAnimation.ref}
              style={{
                fontFamily: "var(--font-rockwell)",
                ...titleAnimation.style,
              }}
              className="text-[14px] text-[#7F7F7F] leading-[100%] font-normal uppercase"
            >
              serviços
            </motion.p>
            <motion.div
              ref={contentAnimation.ref}
              style={contentAnimation.style}
              className="flex flex-col gap-[24px] lg:gap-[20px] max-w-[934px]"
            >
              <h2 className="text-[24px] md:text-[38px] lg:text-[46px] leading-[110%] lg:leading-[100%] font-normal">
                Conheça as soluções da GTR que unem expertise financeira e
                imobiliária para{" "}
                <span className="text-[#84A0BA]">
                  transformar desafios em oportunidades estratégicas de
                  crescimento.
                </span>
              </h2>
              <p className="text-[16px] lg:text-[18px] text-[#757575] max-w-[824px]">
                Nosso portfólio de serviços inclui fusões e aquisições,
                operações de Sale & Leaseback, contratos Built to Suit,
                desenvolvimento imobiliário e logístico, crédito estruturado e
                soluções em energia. Atuamos com visão estratégica para
                potencializar investimentos e gerar valor sustentável em cada
                operação.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
