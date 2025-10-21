"use client";

import { motion } from "motion/react";
import {
  useScrollAnimation,
  useIntenseStaggeredScrollAnimation,
} from "@/app/hooks/useScrollAnimation";

export default function Steps() {
  // Animações separadas para cada versão
  const desktopAnimation = useScrollAnimation({ threshold: 0.3 });
  const mobileAnimation = useIntenseStaggeredScrollAnimation(5, {
    threshold: 0.3,
  });

  const steps = [
    {
      number: "1.",
      title: "Entendimento da Demanda da Empresa",
      description:
        "Identificação do imóvel, relevância estratégica e preferências de aluguel, prazo ou garantias.",
      icon: "/entendimento.svg",
    },
    {
      number: "2.",
      title: "Planejamento e Análise",
      description:
        "Pesquisa de mercado e análise de zoneamento para avaliar valor do imóvel e oportunidades.",
      icon: "/planejamento.svg",
    },
    {
      number: "3.",
      title: "Negociação",
      description:
        "Definição de preço, prazo e garantias; negociação de contratos e seleção de parceiros para securitização.",
      icon: "/negociacao.svg",
    },
    {
      number: "4.",
      title: "Execução",
      description:
        "Diligência legal e ambiental, assinatura de contratos e coordenação de distribuição de CRIs.",
      icon: "/execucao.svg",
    },
    {
      number: "5.",
      title: "Property Management e Venda",
      description:
        "Gestão do relacionamento com inquilinos e fornecedores, renovação de licenças e seguros, e suporte à venda do imóvel.",
      icon: "/property.svg",
    },
  ];

  return (
    <section className="py-[60px] lg:py-[100px] bg-white">
      <div className="max-w-[1440px] mx-auto px-[24px] md:px-6 lg:px-[73px]">
        {/* Desktop Version - md: flex, hidden em mobile */}
        <div
          ref={desktopAnimation.ref}
          className="hidden md:grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-5 gap-[20px] md:gap-[42px]"
        >
          {steps.map((step, index) => {
            const titleMaxWidth: { [key: number]: string } = {
              0: "220px",
              1: "146px",
              2: "none",
              3: "none",
              4: "217px",
            };

            const descriptionClasses = [
              "w-80 md:w-[207px]",
              "w-80 md:w-[213px]",
              "w-80 md:w-[220px]",
              "w-80 md:w-[188px]",
              "w-80 md:w-[242px]",
            ];

            return (
              <motion.div
                key={index}
                style={desktopAnimation.style}
                className="flex flex-col md:items-start items-center text-left"
              >
                <div className=" h-[48px] mb-[40px] md:mb-[50px] flex items-center justify-start">
                  <img src={step.icon} alt={step.title} className="h-[50px]" />
                </div>
                <div className="flex flex-col justify-between lg:h-[145px] items-center md:items-start">
                  <h3
                    className="md:text-lg md:font-normal md:font-['Rockwell'] md:leading-tight md:text-start text-center
                             justify-start text-slate-800 text-lg font-normal font-['Rockwell'] leading-tight mb-[20px]"
                    style={{ color: "#1A2742", maxWidth: titleMaxWidth[index] }}
                  >
                    {step.number} {step.title}
                  </h3>
                  <p
                    className={`md:text-left md:text-slate-800 md:text-base md:font-light md:font-['IBM_Plex_Sans'] md:leading-tight 
                         text-center text-slate-800 text-base font-light font-['IBM_Plex_Sans'] leading-tight ${descriptionClasses[index]}`}
                    style={{ color: "#1A2742" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Version - flex em mobile, md:hidden */}
        <div
          ref={mobileAnimation.ref}
          className="grid md:hidden grid-cols-1 gap-[20px]"
        >
          {steps.map((step, index) => {
            const titleMaxWidth: { [key: number]: string } = {
              0: "220px",
              1: "146px",
              2: "none",
              3: "none",
              4: "217px",
            };

            const descriptionClasses = [
              "w-80 md:w-[207px]",
              "w-80 md:w-[213px]",
              "w-80 md:w-[220px]",
              "w-80 md:w-[188px]",
              "w-80 md:w-[242px]",
            ];

            return (
              <motion.div
                key={index}
                style={mobileAnimation.animations[index]}
                className="flex flex-col md:items-start items-center text-left"
              >
                <div className=" h-[48px] mb-[40px] md:mb-[50px] flex items-center justify-start">
                  <img src={step.icon} alt={step.title} className="h-[50px]" />
                </div>
                <div className="flex flex-col justify-between lg:h-[145px] items-center md:items-start">
                  <h3
                    className="md:text-lg md:font-normal md:font-['Rockwell'] md:leading-tight md:text-start text-center
                             justify-start text-slate-800 text-lg font-normal font-['Rockwell'] leading-tight mb-[20px]"
                    style={{ color: "#1A2742", maxWidth: titleMaxWidth[index] }}
                  >
                    {step.number} {step.title}
                  </h3>
                  <p
                    className={`md:text-left md:text-slate-800 md:text-base md:font-light md:font-['IBM_Plex_Sans'] md:leading-tight 
                         text-center text-slate-800 text-base font-light font-['IBM_Plex_Sans'] leading-tight ${descriptionClasses[index]}`}
                    style={{ color: "#1A2742" }}
                  >
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
