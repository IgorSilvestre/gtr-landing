/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { motion } from "motion/react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const Development: React.FC = () => {
  const { ref: titleRef, style: titleStyle } = useScrollAnimation();
  const { ref: textRef, style: textStyle } = useScrollAnimation();
  const { ref: imageRef, style: imageStyle } = useScrollAnimation();
  const { ref: mobileTitleRef, style: mobileTitleStyle } = useScrollAnimation();
  const { ref: mobileTextRef, style: mobileTextStyle } = useScrollAnimation();
  const { ref: mobileImageRef, style: mobileImageStyle } = useScrollAnimation();

  return (
    <section
      id="development"
      className="bg-[#84A0BA] relative scroll-mt-[260px] lg:scroll-mt-[80px]"
    >
      <div className="hidden lg:flex ">
        <motion.div
          className="lg:w-[680px] relative"
          ref={imageRef}
          style={imageStyle}
        >
          <Image
            src="/Desktop/desenvolvimento/desenvolvimento.webp"
            alt="Fusões e Aquisições"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className=" flex flex-col justify-center px-[71px] py-[83px]">
          <div className="max-w-[664px]">
            <motion.h2
              className="text-white text-[32px] font-normal font-['Rockwell'] leading-10 mb-[25px]"
              ref={titleRef}
              style={titleStyle}
            >
              Desenvolvimento imobiliário Comercial
            </motion.h2>
            <motion.div
              className="mb-[47px] max-w-[609px]"
              ref={textRef}
              style={textStyle}
            >
              <p className="text-white text-lg font-light font-['IBM_Plex_Sans'] leading-relaxed">
                Assessoria especializada para expansão imobiliária nos segmentos
                comercial, logístico e industrial. A atuação abrange
                planejamento estratégico e consultoria financeira, orientando
                para oportunidades de crescimento e desenvolvimento que
                maximizam valor e resultados.
              </p>
              <br />
              <p className="text-white text-lg font-light font-['IBM_Plex_Sans'] leading-relaxed">
                Nossa atuação na área de logística e desenvolvimento industrial
                tem como foco buscar investidores para viabilizar a expansão de
                centros de distribuição, galpões logísticos e unidades fabris em
                todo o território brasileiro. Atuamos de forma estratégica junto
                a empresas nacionais, multinacionais e fundos, oferecendo
                soluções estruturadas para implantação e crescimento de
                operações industriais e logísticas.
              </p>
              <br />
              <p className="text-white text-lg font-light font-['IBM_Plex_Sans'] leading-relaxed">
                Por meio de inteligência de mercado, estruturação de ativos e
                atração de investidores, apoiamos nossos clientes em todas as
                etapas — desde a prospecção de áreas e estruturação jurídica até
                a modelagem financeira e desenvolvimento do projeto.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div
        className="block lg:hidden"
        style={{ overflow: "hidden", overflowX: "hidden", overflowY: "hidden" }}
      >
        <div className="py-[60px]">
          <div className="px-[24px]">
            <motion.h2
              className="text-white text-2xl font-normal font-['Rockwell'] leading-7 mb-[24px]"
              ref={mobileTitleRef}
              style={mobileTitleStyle}
            >
              Desenvolvimento imobiliário Comercial
            </motion.h2>
            <motion.div
              className="mb-[60px]"
              ref={mobileTextRef}
              style={mobileTextStyle}
            >
              <p className="text-white text-base font-light font-['IBM_Plex_Sans'] leading-snug">
                Assessoria especializada para expansão imobiliária nos segmentos
                comercial, logístico e industrial. A atuação abrange
                planejamento estratégico e consultoria financeira, orientando
                para oportunidades de crescimento e desenvolvimento que
                maximizam valor e resultados.
              </p>
              <br />
              <p className="text-white text-base font-light font-['IBM_Plex_Sans'] leading-snug">
                Nossa atuação na área de logística e desenvolvimento industrial
                tem como foco buscar investidores para viabilizar a expansão de
                centros de distribuição, galpões logísticos e unidades fabris em
                todo o território brasileiro.
              </p>
              <br />
              <p className="text-white text-base font-light font-['IBM_Plex_Sans'] leading-snug">
                Por meio de inteligência de mercado, estruturação de ativos e
                atração de investidores, apoiamos nossos clientes em todas as
                etapas — desde a prospecção de áreas e estruturação jurídica até
                a modelagem financeira e desenvolvimento do projeto.
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="relative h-[400px] w-full"
          ref={mobileImageRef}
          style={mobileImageStyle}
        >
          <Image
            src="/Mobile/desenvolvimento/desenvolvimento.webp"
            alt="Desenvolvimento imobiliário"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Development;
