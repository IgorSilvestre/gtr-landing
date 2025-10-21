/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import { motion } from "motion/react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

const Acquisitions: React.FC = () => {
  const { ref: imageRef, style: imageStyle } = useScrollAnimation();
  const { ref: titleRef, style: titleStyle } = useScrollAnimation();
  const { ref: descriptionRef, style: descriptionStyle } = useScrollAnimation();
  const { ref: modalitiesRef, style: modalitiesStyle } = useScrollAnimation();
  const { ref: varejistRef, style: varejistStyle } = useScrollAnimation();
  const { ref: atacadistRef, style: atacadistStyle } = useScrollAnimation();
  const { ref: contratoRef, style: contratoStyle } = useScrollAnimation();

  // Mobile refs
  const { ref: mobileTitleRef, style: mobileTitleStyle } = useScrollAnimation();
  const { ref: mobileDescriptionRef, style: mobileDescriptionStyle } =
    useScrollAnimation();
  const { ref: mobileModalitiesRef, style: mobileModalitiesStyle } =
    useScrollAnimation();
  const { ref: mobileVarejistRef, style: mobileVarejistStyle } =
    useScrollAnimation();
  const { ref: mobileAtacadistRef, style: mobileAtacadistStyle } =
    useScrollAnimation();
  const { ref: mobileContratoRef, style: mobileContratoStyle } =
    useScrollAnimation();
  const { ref: mobileImageRef, style: mobileImageStyle } = useScrollAnimation();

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
    <section className="bg-[var(--color-blue)] relative">
      <div className="hidden lg:flex h-[807px]">
        <motion.div
          className="lg:w-[626px] lg:h-[807px] relative flex-shrink-0"
          ref={imageRef}
          style={imageStyle}
        >
          <Image
            src="/Desktop/energia/energia01.webp"
            alt="Energia"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="flex flex-col justify-center px-[78px] py-[98px] text-[var(--color-primary-dark)]">
          <div className="max-w-[664px]">
            <motion.h2
              className="text-[var(--color-primary-dark)] text-[32px] font-normal font-['Rockwell'] leading-[120%] mb-[25px]"
              ref={titleRef}
              style={titleStyle}
            >
              Mercado Livre de Energia
            </motion.h2>
            <motion.div
              className="mb-[60px] max-w-[609px]"
              ref={descriptionRef}
              style={descriptionStyle}
            >
              <p className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%] max-w-[480px]">
                Atuamos com grandes consumidores, auxiliando na migração e
                cotação dentro do mercado livre de energia.
              </p>
            </motion.div>
          </div>
          <motion.h2
            className="text-[var(--color-primary-dark)] text-[32px] font-normal font-['Rockwell'] leading-[120%] mb-[25px]"
            ref={modalitiesRef}
            style={modalitiesStyle}
          >
            Modalidades de Consumo
          </motion.h2>
          <motion.div
            className="max-w-[570px]"
            ref={varejistRef}
            style={varejistStyle}
          >
            <h3 className="text-[var(--color-primary-dark)] text-[18px] font-bold  font-['IBM_Plex_Sans'] leading-[120%] mb-[25px]">
              Consumidor Varejista
            </h3>
            <ul className="mb-[25px] space-y-1 list-disc ml-14">
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Processo simplificado, a comercializadora assume toda a gestão
              </li>
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Menos burocracia e maior agilidade.
              </li>
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Empresas conectadas em alta tensão já podem migrar,
                independentemente do porte.
              </li>
            </ul>
          </motion.div>
          <motion.div
            className="max-w-[570px]"
            ref={atacadistRef}
            style={atacadistStyle}
          >
            <h3 className="text-[var(--color-primary-dark)] text-[18px] font-bold  font-['IBM_Plex_Sans'] leading-[120%] mb-[25px]">
              Consumidor Atacadista
            </h3>
            <ul className="mb-[25px] space-y-1 list-disc ml-14">
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                A empresa se torna agente da CCEE.
              </li>
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Requer maior gestão e controle interno.
              </li>
              <li className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Indicado para empresas com consumo acima de 500 kW.
              </li>
            </ul>
          </motion.div>
          <motion.p
            className="text-[var(--color-primary-dark)] text-lg font-bold font-['IBM_Plex_Sans'] leading-[140%] max-w-[400px]"
            ref={contratoRef}
            style={contratoStyle}
          >
            Tipos de contrato:{" "}
            <span className="text-[var(--color-primary-dark)] text-lg font-light font-['IBM_Plex_Sans'] leading-[140%]">
              curto, médio e longo prazo, conforme a estratégia da empresa.
            </span>
          </motion.p>
        </div>
      </div>

      {/* Mobile Layout - mirror desktop content stacked vertically */}
      <div className="block lg:hidden">
        <div className="px-[24px] pt-[69px] pb-[49px] text-[var(--color-primary-dark)]">
          <div className="max-w-[664px]">
            <motion.h2
              className="text-[var(--color-primary-dark)] text-[24px] font-normal font-['Rockwell'] leading-[120%] mb-[18px]"
              ref={mobileTitleRef}
              style={mobileTitleStyle}
            >
              Mercado Livre de Energia
            </motion.h2>
            <motion.div
              className="mb-[49px]"
              ref={mobileDescriptionRef}
              style={mobileDescriptionStyle}
            >
              <p className="text-[var(--color-primary-dark)] text-[16px] text-base font-light font-['IBM_Plex_Sans'] leading-[140%] max-w-[342px]">
                Atuamos com grandes consumidores, auxiliando na migração e
                cotação dentro do mercado livre de energia.
              </p>
            </motion.div>
          </div>

          <motion.h2
            className="text-[var(--color-primary-dark)] text-[24px] font-normal font-['Rockwell'] leading-[120%] mb-[18px]"
            ref={mobileModalitiesRef}
            style={mobileModalitiesStyle}
          >
            Modalidades de Consumo
          </motion.h2>

          <motion.div
            className="mb-[24px] max-w-[342px]"
            ref={mobileVarejistRef}
            style={mobileVarejistStyle}
          >
            <h3 className="text-[var(--color-primary-dark)] text-[16px] font-bold  font-['IBM_Plex_Sans'] leading-[120%] mb-[24px]">
              Consumidor Varejista
            </h3>
            <ul className="mb-[12px] space-y-1 list-disc ml-6">
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Processo simplificado, a comercializadora assume toda a gestão
              </li>
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Menos burocracia e maior agilidade.
              </li>
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Empresas conectadas em alta tensão já podem migrar,
                independentemente do porte.
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="mb-[24px] max-w-[342px]"
            ref={mobileAtacadistRef}
            style={mobileAtacadistStyle}
          >
            <h3 className="text-[var(--color-primary-dark)] text-[16px] font-bold font-['IBM_Plex_Sans'] leading-[120%] mb-[24px]">
              Consumidor Atacadista
            </h3>
            <ul className="mb-[12px] space-y-1 list-disc ml-6">
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                A empresa se torna agente da CCEE.
              </li>
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Requer maior gestão e controle interno.
              </li>
              <li className="text-[var(--color-primary-dark)] text-base font-light font-['IBM_Plex_Sans'] leading-[140%]">
                Indicado para empresas com consumo acima de 500 kW.
              </li>
            </ul>
          </motion.div>

          <motion.p
            className="text-[var(--color-primary-dark)] text-base font-bold font-['IBM_Plex_Sans'] leading-[140%] max-w-[342px]"
            ref={mobileContratoRef}
            style={mobileContratoStyle}
          >
            Tipos de contrato:{" "}
            <span className="font-light">
              curto, médio e longo prazo, conforme a estratégia da empresa.
            </span>
          </motion.p>
        </div>

        {/* Image at the bottom like the screenshot */}
        <motion.div
          className="relative h-[500px] w-full"
          ref={mobileImageRef}
          style={mobileImageStyle}
        >
          <Image
            src="/Mobile/energia/energia01.webp"
            alt="Energia"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Acquisitions;
