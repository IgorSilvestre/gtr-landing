"use client";
import React, { useEffect, useRef, useState } from "react";

const Steps = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const steps = [
    {
      title: "Etapa 1: Preparação Financeira (Pré-Due Diligence)",
      description:
        "Revisão de balanços, DREs e endividamento\nIdentificação de divergências e orientações de ajuste\nEstruturação das informações de acordo com padrões de mercado\nCaptação de recursos\nDesmobilização de ativos\nReestruturação e negociação de dívidas tributárias",
      bgColor: "bg-[#84A0BA]",
    },
    {
      title: "Etapa 2: Business Plan",
      description:
        "Construção da história da empresa e perfil dos sócios\nReestruturação societária\nAnálise do setor, concorrência e posicionamento estratégico Estrutura organizacional e portfólio de produtos\nProjeções financeiras e cenários (com ou sem aporte de capital)",
      bgColor: "bg-[#6287A9]",
    },
    {
      title: "Etapa 3: Valuation interno",
      description:
        "Avaliação do valor de mercado com base em histórico e planejamento futuro Projeções de resultados em três cenários: pessimista, realista e otimista Comparação com empresas similares (múltiplos de mercado)\nAplicação das principais metodologias de valuation (DCF, múltiplos, market share)\nDefinição de valor.",
      bgColor: "bg-[#335D84]",
    },
    {
      title: "Etapa 4: Estruturação e Negociação da Transação",
      description:
        "Elaboração de teaser e material informativo (Pitch deck)\nIdentificação e abordagem de potenciais investidores estratégicos e financeiros\nCoordenação do processo de due diligence pelos compradores\nApoio nas negociações de termos (LOI, Term Sheet) e fechamento da operação",
      bgColor: "bg-[#29476B]",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(
              entry.target.getAttribute("data-index") || "0"
            );
            setVisibleCards((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index].sort((a, b) => a - b);
              }
              return prev;
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="bg-[#FFFFFF] py-[60px] lg:py-[100px]  xl:px-[78px] lg:px-[50px]  px-[35px]">
      <div className="container mx-auto max-w-[1440px] ">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-[10px]">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-index={index}
              className={`relative transition-all duration-700 ease-out ${
                visibleCards.includes(index)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-[-100px]"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`,
              }}
            >
              {/* Background Effects */}
              <div className=" xl:h-[404px] h-[460px] relative overflow-hidden">
                <div className="w-80 h-96 left-[320px] top-[404px] absolute bg-zinc-300" />
                <div className="w-[519.67px] h-[830.81px] left-[-248.64px] top-[-0.45px] absolute bg-zinc-300" />
                <div
                  className={`w-[1068.23px] h-[1247.24px] left-[-291.08px] top-[-249.57px] absolute ${step.bgColor} blur-[300px]`}
                />
                <div
                  className={`w-[984.95px] h-[1159.17px] left-[-192.10px] top-[-430.02px] absolute ${step.bgColor} blur-[200px]`}
                />
                <div className="w-[802.05px] h-[986.60px] left-[272.68px] top-[-1017.26px] absolute origin-top-left rotate-[25.14deg] bg-slate-200 rounded-full blur-[200px]" />

                {/* Content */}
                <div className="absolute inset-0 px-[20px] pt-[43px] pb-[70px] flex flex-col z-10">
                  <div className="xl:h-[60px] lg:h-[70px] flex items-start mb-[15px]">
                    <h3 className="text-white xl:text-[21px] lg:text-[18px] leading-[110%] font-normal font-['Rockwell']">
                      {step.title}
                    </h3>
                  </div>
                  <div className="text-white text-sm font-light font-['IBM_Plex_Sans'] leading-tight space-y-[5px]">
                    {step.description.split("\n").map((line, lineIndex) => (
                      <div key={lineIndex} className="flex items-start gap-2">
                        <span className="text-white text-sm mt-1">•</span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className="block lg:hidden">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index + 4] = el;
              }}
              data-index={index + 4}
              className={`relative transition-all duration-700 ease-out ${
                visibleCards.includes(index + 4)
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-[-100px]"
              }`}
              style={{
                transitionDelay: `${index * 300}ms`,
              }}
            >
              {/* Background Effects */}
              <div className="w-full h-[400px] relative overflow-hidden">
                <div className="w-80 h-96 left-[50%] top-[100%] absolute bg-zinc-300 transform -translate-x-1/2" />
                <div className="w-[400px] h-[600px] left-[-100px] top-[-50px] absolute bg-zinc-300" />
                <div
                  className={`w-[800px] h-[900px] left-[-200px] top-[-150px] absolute ${step.bgColor} blur-[200px]`}
                />
                <div
                  className={`w-[700px] h-[800px] left-[-100px] top-[-250px] absolute ${step.bgColor} blur-[150px]`}
                />
                <div className="w-[600px] h-[400px] left-[200px] top-[-500px] absolute origin-top-left rotate-[25.14deg] bg-slate-200 rounded-full blur-[150px]" />

                {/* Content */}
                <div className="absolute inset-0 px-[30px] pt-[43px] pb-[70px] flex flex-col z-10">
                  <div className="h-[80px] flex items-start mb-4">
                    <h3 className="text-white text-lg font-normal font-['Rockwell'] leading-normal">
                      {step.title}
                    </h3>
                  </div>
                  <div className="text-white text-sm font-light font-['IBM_Plex_Sans'] leading-tight space-y-2">
                    {step.description.split("\n").map((line, lineIndex) => (
                      <div key={lineIndex} className="flex items-start gap-2">
                        <span className="text-white text-sm mt-1">•</span>
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
