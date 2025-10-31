/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { motion } from "motion/react";
import {
  useScrollAnimation,
  useStaggeredScrollAnimation,
} from "@/app/hooks/useScrollAnimation";

const Acquisitions: React.FC = () => {
  const sectors = [
    { icon: "/mineracao.svg", name: "MINERAÇÃO" },
    { icon: "/industrias.svg", name: "INDUSTRIAS" },
    { icon: "/agro.svg", name: "AGRO" },
    { icon: "/entretenimento.svg", name: "ENTRETENIMENTO" },
    { icon: "/facilities.svg", name: "FACILITIES" },
    { icon: "/saude.svg", name: "SAÚDE" },
    { icon: "/energia.svg", name: "ENERGIA" },
    { icon: "/construcao.svg", name: "CONSTRUÇÃO E IMOBILIÁRIO" },
    { icon: "/educacao.svg", name: "EDUCAÇÃO" },
    { icon: "/logistica.svg", name: "LOGÍSTICA" },
  ];

  const imageAnimation = useScrollAnimation({ threshold: 0.3 });
  const contentAnimation = useScrollAnimation({ threshold: 0.4 });
  const mobileAnimation = useScrollAnimation({ threshold: 0.3 });

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .rfm-marquee-container {
        overflow: hidden !important;
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }
      .rfm-marquee-container::-webkit-scrollbar {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section
      id="acquisitions"
      className="bg-[#1A2742] relative scroll-mt-[260px] lg:scroll-mt-[80px]"
    >
      <div className="hidden lg:flex min-h-screen">
        <motion.div
          ref={imageAnimation.ref}
          style={imageAnimation.style}
          className="lg:w-[525px] xl:w-[36vw] relative"
        >
          <Image
            src="/Desktop/mea/aquisitions.webp"
            alt="Fusões e Aquisições"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <motion.div
          ref={contentAnimation.ref}
          style={contentAnimation.style}
          className=" flex flex-col justify-center px-[71px] py-[99px]"
        >
          <div className="max-w-[664px]">
            <h2 className="text-white text-[32px] font-normal font-['Rockwell'] leading-10 mb-[25px]">
              Fusões e Aquisições (M&A)
            </h2>
            <div className="mb-[47px] max-w-[609px]">
              <p className="text-white text-lg font-light font-['IBM_Plex_Sans'] leading-relaxed">
                Nossa área de Fusões e Aquisições é especializada em preparar
                empresas para{" "}
                <span className="font-semibold">
                  processos de venda majoritária.
                </span>{" "}
                Atuamos desde a preparação da empresa para o processo de M&A até
                a concretização da venda com players estratégicos sem expor a
                empresa no mercado.
              </p>
              <br />
              <p className="text-white text-lg font-light font-['IBM_Plex_Sans'] leading-relaxed">
                Atuamos junto a fundos de private equity e players estratégicos
                em cada região de atuação e estamos presentes nos seguintes
                setores:
              </p>
            </div>
            <div className="flex flex-col gap-y-[31px]">
              <div className="flex flex-row gap-x-[50px]">
                {sectors.slice(0, 5).map((sector, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="mb-[30px] h-[40px] flex items-center justify-center">
                      <Image
                        src={sector.icon}
                        alt={sector.name}
                        width={40}
                        height={40}
                        className="w-auto h-auto max-h-[40px] object-contain filter brightness-0 invert"
                      />
                    </div>
                    <span className="text-white text-sm font-normal font-['Rockwell'] uppercase leading-none text-center whitespace-nowrap">
                      {sector.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex flex-row gap-x-[50px]">
                {sectors.slice(5, 10).map((sector, index) => (
                  <div key={index + 5} className="flex flex-col items-center">
                    <div className="mb-[30px] h-[40px] flex items-center justify-center">
                      <Image
                        src={sector.icon}
                        alt={sector.name}
                        width={40}
                        height={40}
                        className="w-auto h-auto max-h-[40px] object-contain filter brightness-0 invert"
                      />
                    </div>
                    <span className="text-white text-sm font-normal font-['Rockwell'] uppercase leading-none text-center whitespace-nowrap">
                      {sector.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile Layout */}
      <motion.div
        ref={mobileAnimation.ref}
        style={mobileAnimation.style}
        className="block lg:hidden"
      >
        {/* Content */}
        <div className="py-[60px]">
          <div className="px-[24px]">
            {/* Title */}
            <h2 className="text-white text-2xl font-normal font-['Rockwell'] leading-7 mb-[24px]">
              Fusões e Aquisições (M&A)
            </h2>

            {/* Description */}
            <div className="mb-[60px]">
              <p className="text-white text-base font-light font-['IBM_Plex_Sans'] leading-snug">
                Nossa área de Fusões e Aquisições é especializada em preparar
                empresas para{" "}
                <span className="font-semibold">
                  processos de venda majoritária.
                </span>{" "}
                Atuamos desde a preparação da empresa para o processo de M&A até
                a concretização da venda com players estratégicos sem expor a
                empresa no mercado.
              </p>
              <br />
              <p className="text-white text-base font-light font-['IBM_Plex_Sans'] leading-snug">
                Atuamos junto a fundos de private equity e players estratégicos
                em cada região de atuação e estamos presentes nos seguintes
                setores:
              </p>
            </div>
          </div>

          {/* Sectors Marquee */}
          <div
            className="w-full h-[80px] flex items-center"
            style={{ overflow: "hidden" }}
          >
            <Marquee gradient={false} speed={30} direction="right">
              {sectors.map((sector, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center mr-[40px] h-full justify-center"
                >
                  <div className="mb-2 h-[32px] flex items-center justify-center">
                    <Image
                      src={sector.icon}
                      alt={sector.name}
                      width={32}
                      height={32}
                      className="w-auto h-auto max-h-[32px] object-contain filter brightness-0 invert"
                    />
                  </div>
                  <span className="text-white text-sm font-normal font-['Rockwell'] leading-none text-center whitespace-nowrap">
                    {sector.name}
                  </span>
                </div>
              ))}
              {/* Duplicate for seamless loop */}
              {sectors.map((sector, index) => (
                <div
                  key={`duplicate-${index}`}
                  className="flex flex-col items-center mr-[40px] h-full justify-center"
                >
                  <div className="mb-2 h-[32px] flex items-center justify-center">
                    <Image
                      src={sector.icon}
                      alt={sector.name}
                      width={32}
                      height={32}
                      className="w-auto h-auto max-h-[32px] object-contain filter brightness-0 invert"
                    />
                  </div>
                  <span className="text-white text-sm font-normal font-['Rockwell'] leading-none text-center whitespace-nowrap">
                    {sector.name}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>

        {/* Image */}
        <div className="relative h-[400px] w-full">
          <Image
            src="/Mobile/mea/aquisitions.webp"
            alt="Fusões e Aquisições"
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Acquisitions;
